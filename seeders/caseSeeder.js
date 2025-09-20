const mongoose = require('mongoose');
const Case = require('../models/Case');
const sampleCases = require('../data/sampleCases');
const config = require('../config');

class CaseSeeder {
  /**
   * Connect to database
   */
  async connect() {
    try {
      await mongoose.connect(process.env.MONGODB_URI || config.database.uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true
      });
      console.log('✅ Database connected successfully');
    } catch (error) {
      console.error('❌ Database connection failed:', error.message);
      throw error;
    }
  }

  /**
   * Disconnect from database
   */
  async disconnect() {
    try {
      await mongoose.disconnect();
      console.log('✅ Database disconnected successfully');
    } catch (error) {
      console.error('❌ Database disconnection failed:', error.message);
    }
  }

  /**
   * Clear existing cases
   */
  async clearCases() {
    try {
      const result = await Case.deleteMany({});
      console.log(`🗑️  Cleared ${result.deletedCount} existing cases`);
      return result.deletedCount;
    } catch (error) {
      console.error('❌ Error clearing cases:', error.message);
      throw error;
    }
  }

  /**
   * Seed sample cases
   */
  async seedCases(clearExisting = false) {
    try {
      if (clearExisting) {
        await this.clearCases();
      }

      let totalSeeded = 0;
      const results = {
        success: [],
        failed: [],
        duplicates: []
      };

      // Process each department
      for (const [department, cases] of Object.entries(sampleCases)) {
        console.log(`\n📚 Seeding ${department} cases...`);
        
        for (const caseData of cases) {
          try {
            // Check for duplicates
            const existingCase = await Case.findOne({ 
              title: caseData.title,
              isActive: true 
            });

            if (existingCase && !clearExisting) {
              results.duplicates.push({
                title: caseData.title,
                department: department
              });
              console.log(`⚠️  Duplicate: ${caseData.title}`);
              continue;
            }

            // Create new case
            const newCase = new Case(caseData);
            const savedCase = await newCase.save();
            
            results.success.push({
              id: savedCase._id,
              title: savedCase.title,
              caseId: savedCase.caseId,
              department: department
            });

            totalSeeded++;
            console.log(`✅ Created: ${caseData.title} (${savedCase.caseId})`);

          } catch (error) {
            results.failed.push({
              title: caseData.title || 'Unknown',
              department: department,
              error: error.message
            });
            console.log(`❌ Failed: ${caseData.title} - ${error.message}`);
          }
        }
      }

      // Summary
      console.log('\n📊 SEEDING SUMMARY:');
      console.log(`✅ Successfully seeded: ${results.success.length} cases`);
      console.log(`❌ Failed: ${results.failed.length} cases`);
      console.log(`⚠️  Duplicates skipped: ${results.duplicates.length} cases`);
      console.log(`📈 Total processed: ${totalSeeded} new cases`);

      return {
        totalSeeded: results.success.length,
        failed: results.failed.length,
        duplicates: results.duplicates.length,
        results
      };

    } catch (error) {
      console.error('❌ Error seeding cases:', error.message);
      throw error;
    }
  }

  /**
   * Generate additional random cases for testing
   */
  async generateRandomCases(count = 10) {
    try {
      console.log(`\n🎲 Generating ${count} random test cases...`);

      const departments = ['cardiology', 'neurology', 'endocrinology', 'pulmonology', 'emergency'];
      const difficulties = ['Beginner', 'Intermediate', 'Advanced'];
      const genders = ['Male', 'Female'];
      
      const generatedCases = [];

      for (let i = 0; i < count; i++) {
        const randomDept = departments[Math.floor(Math.random() * departments.length)];
        const randomDifficulty = difficulties[Math.floor(Math.random() * difficulties.length)];
        const randomGender = genders[Math.floor(Math.random() * genders.length)];
        const randomAge = Math.floor(Math.random() * 80) + 20; // 20-100 yaş

        const caseData = {
          title: `Test Case ${i + 1} - ${randomDept}`,
          description: `Bu ${randomDifficulty.toLowerCase()} seviyesinde test vakasıdır. ${randomAge} yaşında ${randomGender.toLowerCase()} hasta ile ilgili ${randomDept} departmanı vakası.`,
          departmentId: randomDept,
          difficulty: randomDifficulty,
          estimatedTime: Math.floor(Math.random() * 60) + 10, // 10-70 dakika
          symptoms: [
            `Belirti ${i + 1}`,
            `Semptom ${i + 1}`,
            `Yakınma ${i + 1}`
          ],
          patientInfo: {
            age: randomAge,
            gender: randomGender,
            medicalHistory: [],
            currentMedications: [],
            allergies: []
          },
          diagnosticTests: [
            {
              name: `Test ${i + 1}`,
              result: `Test sonucu ${i + 1}`,
              normalRange: "Normal değer aralığı",
              isAbnormal: Math.random() > 0.5
            }
          ],
          vitalSigns: {
            bloodPressure: `${120 + Math.floor(Math.random() * 40)}/${80 + Math.floor(Math.random() * 20)} mmHg`,
            heartRate: `${60 + Math.floor(Math.random() * 40)} bpm`,
            temperature: `${36 + Math.random() * 2}°C`,
            oxygenSaturation: `${95 + Math.floor(Math.random() * 5)}%`
          },
          correctDiagnosis: {
            primary: `Test Tanısı ${i + 1}`,
            icdCode: `Z${Math.floor(Math.random() * 99)}.${Math.floor(Math.random() * 9)}`
          },
          differentialDiagnosis: [
            {
              diagnosis: `Ayırıcı tanı ${i + 1}`,
              probability: difficulties[Math.floor(Math.random() * 3)]
            }
          ],
          treatment: {
            immediate: [`Acil tedavi ${i + 1}`],
            medications: [
              {
                name: `İlaç ${i + 1}`,
                dosage: `${Math.floor(Math.random() * 500) + 50}mg`,
                frequency: `${Math.floor(Math.random() * 3) + 1}x1`
              }
            ]
          },
          learningPoints: [
            {
              topic: `Öğrenme noktası ${i + 1}`,
              content: `Bu vaka ile ilgili önemli bilgi ${i + 1}`,
              category: 'Other'
            }
          ],
          tags: [`test-${i + 1}`, randomDept, randomDifficulty.toLowerCase()]
        };

        try {
          const newCase = new Case(caseData);
          const savedCase = await newCase.save();
          generatedCases.push(savedCase);
          console.log(`✅ Generated: ${caseData.title} (${savedCase.caseId})`);
        } catch (error) {
          console.log(`❌ Failed to generate case ${i + 1}: ${error.message}`);
        }
      }

      console.log(`\n🎲 Generated ${generatedCases.length} random test cases`);
      return generatedCases;

    } catch (error) {
      console.error('❌ Error generating random cases:', error.message);
      throw error;
    }
  }

  /**
   * Get seeding statistics
   */
  async getStatistics() {
    try {
      const stats = await Case.aggregate([
        { $match: { isActive: true } },
        {
          $group: {
            _id: '$departmentId',
            count: { $sum: 1 },
            difficulties: { $push: '$difficulty' }
          }
        },
        {
          $project: {
            department: '$_id',
            count: 1,
            beginner: {
              $size: {
                $filter: {
                  input: '$difficulties',
                  cond: { $eq: ['$$this', 'Beginner'] }
                }
              }
            },
            intermediate: {
              $size: {
                $filter: {
                  input: '$difficulties',
                  cond: { $eq: ['$$this', 'Intermediate'] }
                }
              }
            },
            advanced: {
              $size: {
                $filter: {
                  input: '$difficulties',
                  cond: { $eq: ['$$this', 'Advanced'] }
                }
              }
            }
          }
        },
        { $sort: { count: -1 } }
      ]);

      const totalCases = await Case.countDocuments({ isActive: true });

      console.log('\n📊 DATABASE STATISTICS:');
      console.log(`📈 Total active cases: ${totalCases}`);
      console.log('\n📚 Cases by department:');
      
      stats.forEach(stat => {
        console.log(`  ${stat.department}: ${stat.count} cases`);
        console.log(`    └─ Beginner: ${stat.beginner}, Intermediate: ${stat.intermediate}, Advanced: ${stat.advanced}`);
      });

      return { totalCases, departments: stats };

    } catch (error) {
      console.error('❌ Error getting statistics:', error.message);
      throw error;
    }
  }

  /**
   * Validate all cases in database
   */
  async validateCases() {
    try {
      console.log('\n🔍 Validating all cases in database...');

      const cases = await Case.find({ isActive: true });
      const validationResults = {
        valid: [],
        invalid: []
      };

      for (const caseDoc of cases) {
        try {
          await caseDoc.validate();
          validationResults.valid.push({
            id: caseDoc._id,
            title: caseDoc.title,
            caseId: caseDoc.caseId
          });
        } catch (error) {
          validationResults.invalid.push({
            id: caseDoc._id,
            title: caseDoc.title,
            caseId: caseDoc.caseId,
            errors: error.errors ? Object.keys(error.errors) : [error.message]
          });
          console.log(`❌ Invalid case: ${caseDoc.title} - ${error.message}`);
        }
      }

      console.log(`\n✅ Valid cases: ${validationResults.valid.length}`);
      console.log(`❌ Invalid cases: ${validationResults.invalid.length}`);

      return validationResults;

    } catch (error) {
      console.error('❌ Error validating cases:', error.message);
      throw error;
    }
  }
}

module.exports = CaseSeeder;