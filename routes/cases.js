const express = require('express');
const caseController = require('../controllers/caseController');
const { caseValidationMiddleware } = require('../middleware/caseValidation');
const { authenticateToken } = require('../middleware/auth');
const { generalLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

/**
 * Public Routes (No authentication required)
 * These routes are accessible to all users for browsing cases
 */

// Get all cases with filtering and pagination
router.get('/', 
  generalLimiter,
  caseValidationMiddleware.validateListCases,
  caseController.getCases
);

// Get cases by department
router.get('/department/:deptId', 
  generalLimiter,
  caseValidationMiddleware.validateListCases,
  caseController.getCasesByDepartment
);

// Get case statistics
router.get('/statistics', 
  generalLimiter,
  caseController.getStatistics
);

// Get a single case by ID
router.get('/:id', 
  generalLimiter,
  caseController.getCaseById
);

/**
 * Protected Routes (Authentication required)
 * These routes require user authentication
 */

// Submit diagnosis for a case
router.post('/:id/diagnosis', 
  generalLimiter,
  authenticateToken,
  caseValidationMiddleware.validateSubmitDiagnosis,
  caseController.submitDiagnosis
);

// Get AI hint for a case
router.post('/:id/ai-hint', 
  generalLimiter,
  authenticateToken,
  caseController.getAiHint
);

/**
 * Admin Routes (Authentication + Admin privileges required)
 * These routes are for case management
 */

// Create a new case
router.post('/', 
  generalLimiter,
  authenticateToken,
  caseValidationMiddleware.validateCreateCase,
  caseController.createCase
);

// Update a case
router.put('/:id', 
  generalLimiter,
  authenticateToken,
  caseValidationMiddleware.validateUpdateCase,
  caseController.updateCase
);

// Delete a case (soft delete)
router.delete('/:id', 
  generalLimiter,
  authenticateToken,
  caseController.deleteCase
);

// Bulk import cases
router.post('/bulk-import', 
  generalLimiter,
  authenticateToken,
  caseValidationMiddleware.validateBulkImport,
  caseController.bulkImport
);

/**
 * Additional utility routes
 */

// Search cases (alternative endpoint for more complex searches)
router.get('/search/advanced', 
  generalLimiter,
  caseValidationMiddleware.validateListCases,
  caseController.getCases
);

// Get cases by multiple departments
router.post('/departments/filter', 
  generalLimiter,
  caseValidationMiddleware.validateListCases,
  (req, res, next) => {
    // Transform body departments to query departmentId
    if (req.body.departments && Array.isArray(req.body.departments)) {
      req.query.departmentId = { $in: req.body.departments };
    }
    next();
  },
  caseController.getCases
);

/**
 * Case interaction routes
 */

// Like/bookmark a case (future feature)
router.post('/:id/bookmark', 
  generalLimiter,
  authenticateToken,
  (req, res) => {
    res.status(501).json({
      success: false,
      message: 'Bookmark feature coming soon'
    });
  }
);

// Rate a case (future feature)
router.post('/:id/rate', 
  generalLimiter,
  authenticateToken,
  (req, res) => {
    res.status(501).json({
      success: false,
      message: 'Rating feature coming soon'
    });
  }
);

// Report a case (future feature)
router.post('/:id/report', 
  generalLimiter,
  authenticateToken,
  (req, res) => {
    res.status(501).json({
      success: false,
      message: 'Report feature coming soon'
    });
  }
);

module.exports = router;