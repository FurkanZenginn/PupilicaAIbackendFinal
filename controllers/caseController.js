const Case = require('../models/Case');
const { catchAsync } = require('../middleware/errorHandler');
const { 
  NotFoundError,
  ValidationError,
  ConflictError 
} = require('../utils/errors');

class CaseController {
  /**
   * Get all cases with filtering, pagination, and search
   * GET /api/v1/cases
   */
  getCases = catchAsync(async (req, res) => {
    try {
      const {
        page = 1,
        limit = 10,
        departmentId,
        difficulty,
        search,
        isCompleted,
        isActive = true,
        sortBy = 'createdAt',
        sortOrder = 'desc'
      } = req.query;

      // Build query
      const query = { isActive: isActive === 'true' };

      // Add filters
      if (departmentId) {
        query.departmentId = departmentId;
      }

      if (difficulty) {
        query.difficulty = difficulty;
      }

      if (isCompleted !== undefined) {
        query.isCompleted = isCompleted === 'true';
      }

      // Search functionality
      if (search) {
        query.$or = [
          { title: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } },
          { 'correctDiagnosis.primary': { $regex: search, $options: 'i' } },
          { symptoms: { $elemMatch: { $regex: search, $options: 'i' } } },
          { tags: { $elemMatch: { $regex: search, $options: 'i' } } }
        ];
      }

      // Calculate pagination
      const skip = (parseInt(page) - 1) * parseInt(limit);
      const parsedLimit = parseInt(limit);

      // Build sort object
      const sort = {};
      sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

      // Execute query with pagination
      const [cases, totalCases] = await Promise.all([
        Case.find(query)
          .sort(sort)
          .skip(skip)
          .limit(parsedLimit)
          .populate('author', 'firstName lastName email')
          .lean(),
        Case.countDocuments(query)
      ]);

      // Calculate pagination info
      const totalPages = Math.ceil(totalCases / parsedLimit);
      const hasNextPage = page < totalPages;
      const hasPrevPage = page > 1;

      res.status(200).json({
        success: true,
        message: 'Cases retrieved successfully',
        data: cases,
        pagination: {
          page: parseInt(page),
          limit: parsedLimit,
          total: totalCases,
          totalPages,
          hasNextPage,
          hasPrevPage
        },
        filters: {
          departmentId,
          difficulty,
          search,
          isCompleted,
          isActive
        }
      });
    } catch (error) {
      throw error;
    }
  });

  /**
   * Get a single case by ID
   * GET /api/v1/cases/:id
   */
  getCaseById = catchAsync(async (req, res) => {
    try {
      const { id } = req.params;

      const caseData = await Case.findById(id)
        .populate('author', 'firstName lastName email')
        .lean();

      if (!caseData) {
        throw new NotFoundError('Case not found');
      }

      if (!caseData.isActive) {
        throw new NotFoundError('Case is no longer available');
      }

      // Increment view count
      await Case.findByIdAndUpdate(id, { $inc: { 'stats.views': 1 } });

      res.status(200).json({
        success: true,
        message: 'Case retrieved successfully',
        data: caseData
      });
    } catch (error) {
      if (error.name === 'CastError') {
        throw new ValidationError('Invalid case ID format');
      }
      throw error;
    }
  });

  /**
   * Get cases by department
   * GET /api/v1/cases/department/:deptId
   */
  getCasesByDepartment = catchAsync(async (req, res) => {
    try {
      const { deptId } = req.params;
      const {
        page = 1,
        limit = 10,
        difficulty,
        sortBy = 'createdAt',
        sortOrder = 'desc'
      } = req.query;

      // Validate department
      const validDepartments = ['cardiology', 'neurology', 'endocrinology', 'pulmonology', 'emergency', 'gastroenterology', 'psychiatry', 'dermatology'];
      if (!validDepartments.includes(deptId)) {
        throw new ValidationError('Invalid department ID');
      }

      // Build query
      const query = { 
        departmentId: deptId, 
        isActive: true 
      };

      if (difficulty) {
        query.difficulty = difficulty;
      }

      // Calculate pagination
      const skip = (parseInt(page) - 1) * parseInt(limit);
      const parsedLimit = parseInt(limit);

      // Build sort object
      const sort = {};
      sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

      // Execute query
      const [cases, totalCases] = await Promise.all([
        Case.find(query)
          .sort(sort)
          .skip(skip)
          .limit(parsedLimit)
          .populate('author', 'firstName lastName email')
          .lean(),
        Case.countDocuments(query)
      ]);

      const totalPages = Math.ceil(totalCases / parsedLimit);

      res.status(200).json({
        success: true,
        message: `Cases for department ${deptId} retrieved successfully`,
        data: cases,
        pagination: {
          page: parseInt(page),
          limit: parsedLimit,
          total: totalCases,
          totalPages,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1
        },
        department: {
          id: deptId,
          totalCases
        }
      });
    } catch (error) {
      throw error;
    }
  });

  /**
   * Create a new case
   * POST /api/v1/cases
   */
  createCase = catchAsync(async (req, res) => {
    try {
      const caseData = {
        ...req.body,
        author: req.user?.id // Add author if user is authenticated
      };

      // Check for duplicate title
      const existingCase = await Case.findOne({ 
        title: caseData.title, 
        isActive: true 
      });

      if (existingCase) {
        throw new ConflictError('A case with this title already exists');
      }

      const newCase = new Case(caseData);
      const savedCase = await newCase.save();

      // Populate author info
      await savedCase.populate('author', 'firstName lastName email');

      res.status(201).json({
        success: true,
        message: 'Case created successfully',
        data: savedCase
      });
    } catch (error) {
      if (error.name === 'ValidationError') {
        const validationErrors = Object.values(error.errors).map(err => ({
          field: err.path,
          message: err.message
        }));
        
        throw new ValidationError('Case validation failed', validationErrors);
      }
      throw error;
    }
  });

  /**
   * Update a case
   * PUT /api/v1/cases/:id
   */
  updateCase = catchAsync(async (req, res) => {
    try {
      const { id } = req.params;
      const updateData = req.body;

      // Check if case exists
      const existingCase = await Case.findById(id);
      if (!existingCase) {
        throw new NotFoundError('Case not found');
      }

      // Check for title conflict (if title is being updated)
      if (updateData.title && updateData.title !== existingCase.title) {
        const duplicateCase = await Case.findOne({ 
          title: updateData.title, 
          isActive: true,
          _id: { $ne: id }
        });

        if (duplicateCase) {
          throw new ConflictError('A case with this title already exists');
        }
      }

      // Update the case
      const updatedCase = await Case.findByIdAndUpdate(
        id,
        { 
          ...updateData,
          lastModified: new Date(),
          version: existingCase.version + 1
        },
        { 
          new: true, 
          runValidators: true 
        }
      ).populate('author', 'firstName lastName email');

      res.status(200).json({
        success: true,
        message: 'Case updated successfully',
        data: updatedCase
      });
    } catch (error) {
      if (error.name === 'CastError') {
        throw new ValidationError('Invalid case ID format');
      }
      if (error.name === 'ValidationError') {
        const validationErrors = Object.values(error.errors).map(err => ({
          field: err.path,
          message: err.message
        }));
        
        throw new ValidationError('Case validation failed', validationErrors);
      }
      throw error;
    }
  });

  /**
   * Delete a case (soft delete)
   * DELETE /api/v1/cases/:id
   */
  deleteCase = catchAsync(async (req, res) => {
    try {
      const { id } = req.params;

      const caseData = await Case.findById(id);
      if (!caseData) {
        throw new NotFoundError('Case not found');
      }

      // Soft delete by setting isActive to false
      await Case.findByIdAndUpdate(id, { 
        isActive: false,
        lastModified: new Date()
      });

      res.status(200).json({
        success: true,
        message: 'Case deleted successfully',
        data: { id }
      });
    } catch (error) {
      if (error.name === 'CastError') {
        throw new ValidationError('Invalid case ID format');
      }
      throw error;
    }
  });

  /**
   * Submit diagnosis for a case
   * POST /api/v1/cases/:id/diagnosis
   */
  submitDiagnosis = catchAsync(async (req, res) => {
    try {
      const { id } = req.params;
      const { diagnosis, reasoning, timeSpent = 0 } = req.body;

      const caseData = await Case.findById(id);
      if (!caseData) {
        throw new NotFoundError('Case not found');
      }

      if (!caseData.isActive) {
        throw new NotFoundError('Case is no longer available');
      }

      // Calculate score based on diagnosis accuracy
      let score = 0;
      let feedback = '';
      let isCorrect = false;

      const correctDiagnosis = caseData.correctDiagnosis.primary.toLowerCase();
      const submittedDiagnosis = diagnosis.toLowerCase();

      // Simple scoring algorithm
      if (submittedDiagnosis === correctDiagnosis) {
        score = 100;
        isCorrect = true;
        feedback = 'Excellent! Your diagnosis is completely correct.';
      } else if (submittedDiagnosis.includes(correctDiagnosis) || correctDiagnosis.includes(submittedDiagnosis)) {
        score = 75;
        feedback = 'Good! Your diagnosis is partially correct.';
      } else {
        // Check against differential diagnoses
        const isInDifferential = caseData.differentialDiagnosis.some(diff => 
          diff.diagnosis.toLowerCase().includes(submittedDiagnosis) ||
          submittedDiagnosis.includes(diff.diagnosis.toLowerCase())
        );

        if (isInDifferential) {
          score = 50;
          feedback = 'Your diagnosis is a valid differential diagnosis.';
        } else {
          score = 25;
          feedback = 'Your diagnosis is not correct. Please review the case.';
        }
      }

      // Record completion statistics
      await caseData.recordCompletion(score, timeSpent);

      res.status(200).json({
        success: true,
        message: 'Diagnosis submitted successfully',
        data: {
          score,
          isCorrect,
          feedback,
          correctDiagnosis: caseData.correctDiagnosis.primary,
          submittedDiagnosis: diagnosis,
          reasoning,
          timeSpent,
          learningPoints: caseData.learningPoints,
          treatment: caseData.treatment
        }
      });
    } catch (error) {
      if (error.name === 'CastError') {
        throw new ValidationError('Invalid case ID format');
      }
      throw error;
    }
  });

  /**
   * Get AI hint for a case
   * POST /api/v1/cases/:id/ai-hint
   */
  getAiHint = catchAsync(async (req, res) => {
    try {
      const { id } = req.params;
      const { hintType = 'general' } = req.body;

      const caseData = await Case.findById(id);
      if (!caseData) {
        throw new NotFoundError('Case not found');
      }

      if (!caseData.isActive) {
        throw new NotFoundError('Case is no longer available');
      }

      let hint = '';
      
      switch (hintType) {
        case 'symptoms':
          hint = `Key symptoms to consider: ${caseData.symptoms.slice(0, 2).join(', ')}`;
          break;
        case 'tests':
          if (caseData.diagnosticTests.length > 0) {
            const abnormalTests = caseData.diagnosticTests.filter(test => test.isAbnormal);
            hint = abnormalTests.length > 0 
              ? `Pay attention to abnormal test results: ${abnormalTests[0].name}`
              : `Consider the diagnostic test results carefully.`;
          } else {
            hint = 'No specific test hints available.';
          }
          break;
        case 'differential':
          if (caseData.differentialDiagnosis.length > 0) {
            const highProbDiff = caseData.differentialDiagnosis.find(diff => diff.probability === 'High');
            hint = highProbDiff 
              ? `Consider this in your differential: ${highProbDiff.diagnosis}`
              : 'Think about the most likely differential diagnoses.';
          } else {
            hint = 'Consider what conditions could present similarly.';
          }
          break;
        default:
          hint = `This ${caseData.difficulty.toLowerCase()} case involves a ${caseData.patientInfo.age}-year-old ${caseData.patientInfo.gender.toLowerCase()} patient. Focus on the presenting symptoms and patient history.`;
      }

      res.status(200).json({
        success: true,
        message: 'AI hint generated successfully',
        data: {
          hint,
          hintType,
          caseId: id
        }
      });
    } catch (error) {
      if (error.name === 'CastError') {
        throw new ValidationError('Invalid case ID format');
      }
      throw error;
    }
  });

  /**
   * Bulk import cases
   * POST /api/v1/cases/bulk-import
   */
  bulkImport = catchAsync(async (req, res) => {
    try {
      const { cases } = req.body;
      
      const results = {
        success: [],
        failed: [],
        duplicates: []
      };

      for (const caseData of cases) {
        try {
          // Check for duplicates
          const existingCase = await Case.findOne({ 
            title: caseData.title, 
            isActive: true 
          });

          if (existingCase) {
            results.duplicates.push({
              title: caseData.title,
              reason: 'Case with this title already exists'
            });
            continue;
          }

          // Create new case
          const newCase = new Case({
            ...caseData,
            author: req.user?.id
          });

          const savedCase = await newCase.save();
          results.success.push({
            id: savedCase._id,
            title: savedCase.title,
            caseId: savedCase.caseId
          });

        } catch (error) {
          results.failed.push({
            title: caseData.title || 'Unknown',
            reason: error.message
          });
        }
      }

      res.status(201).json({
        success: true,
        message: 'Bulk import completed',
        data: {
          imported: results.success.length,
          failed: results.failed.length,
          duplicates: results.duplicates.length,
          total: cases.length,
          results
        }
      });
    } catch (error) {
      throw error;
    }
  });

  /**
   * Get case statistics
   * GET /api/v1/cases/statistics
   */
  getStatistics = catchAsync(async (req, res) => {
    try {
      const stats = await Case.aggregate([
        { $match: { isActive: true } },
        {
          $group: {
            _id: null,
            totalCases: { $sum: 1 },
            totalViews: { $sum: '$stats.views' },
            totalCompletions: { $sum: '$stats.completions' },
            averageScore: { $avg: '$stats.averageScore' },
            averageTime: { $avg: '$stats.averageTime' }
          }
        }
      ]);

      const departmentStats = await Case.aggregate([
        { $match: { isActive: true } },
        {
          $group: {
            _id: '$departmentId',
            count: { $sum: 1 },
            avgViews: { $avg: '$stats.views' },
            avgCompletions: { $avg: '$stats.completions' }
          }
        },
        { $sort: { count: -1 } }
      ]);

      const difficultyStats = await Case.aggregate([
        { $match: { isActive: true } },
        {
          $group: {
            _id: '$difficulty',
            count: { $sum: 1 },
            avgScore: { $avg: '$stats.averageScore' },
            avgTime: { $avg: '$stats.averageTime' }
          }
        }
      ]);

      res.status(200).json({
        success: true,
        message: 'Statistics retrieved successfully',
        data: {
          overall: stats[0] || {
            totalCases: 0,
            totalViews: 0,
            totalCompletions: 0,
            averageScore: 0,
            averageTime: 0
          },
          byDepartment: departmentStats,
          byDifficulty: difficultyStats
        }
      });
    } catch (error) {
      throw error;
    }
  });
}

module.exports = new CaseController();