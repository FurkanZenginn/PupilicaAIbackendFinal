const Joi = require('joi');

// Case-specific validation schemas
const caseSchemas = {
  // Create case validation
  createCase: Joi.object({
    title: Joi.string()
      .trim()
      .min(3)
      .max(200)
      .required()
      .messages({
        'string.min': 'Case title must be at least 3 characters long',
        'string.max': 'Case title cannot exceed 200 characters',
        'any.required': 'Case title is required'
      }),

    description: Joi.string()
      .trim()
      .min(10)
      .max(2000)
      .required()
      .messages({
        'string.min': 'Case description must be at least 10 characters long',
        'string.max': 'Case description cannot exceed 2000 characters',
        'any.required': 'Case description is required'
      }),

    departmentId: Joi.string()
      .valid('cardiology', 'neurology', 'endocrinology', 'pulmonology', 'emergency', 'gastroenterology', 'psychiatry', 'dermatology')
      .required()
      .messages({
        'any.only': 'Invalid department. Must be one of: cardiology, neurology, endocrinology, pulmonology, emergency, gastroenterology, psychiatry, dermatology',
        'any.required': 'Department is required'
      }),

    difficulty: Joi.string()
      .valid('Beginner', 'Intermediate', 'Advanced')
      .required()
      .messages({
        'any.only': 'Difficulty must be Beginner, Intermediate, or Advanced',
        'any.required': 'Difficulty level is required'
      }),

    estimatedTime: Joi.number()
      .integer()
      .min(5)
      .max(120)
      .required()
      .messages({
        'number.min': 'Estimated time must be at least 5 minutes',
        'number.max': 'Estimated time cannot exceed 120 minutes',
        'any.required': 'Estimated time is required'
      }),

    symptoms: Joi.array()
      .items(
        Joi.string()
          .trim()
          .min(2)
          .max(100)
          .messages({
            'string.min': 'Each symptom must be at least 2 characters long',
            'string.max': 'Each symptom cannot exceed 100 characters'
          })
      )
      .min(1)
      .max(20)
      .required()
      .messages({
        'array.min': 'At least one symptom is required',
        'array.max': 'Cannot have more than 20 symptoms',
        'any.required': 'Symptoms are required'
      }),

    patientInfo: Joi.object({
      age: Joi.number()
        .integer()
        .min(0)
        .max(150)
        .required()
        .messages({
          'number.min': 'Patient age cannot be negative',
          'number.max': 'Patient age cannot exceed 150',
          'any.required': 'Patient age is required'
        }),

      gender: Joi.string()
        .valid('Male', 'Female', 'Other')
        .required()
        .messages({
          'any.only': 'Gender must be Male, Female, or Other',
          'any.required': 'Patient gender is required'
        }),

      medicalHistory: Joi.array()
        .items(
          Joi.object({
            condition: Joi.string()
              .trim()
              .min(2)
              .max(100)
              .required()
              .messages({
                'string.min': 'Medical condition must be at least 2 characters long',
                'string.max': 'Medical condition cannot exceed 100 characters',
                'any.required': 'Medical condition is required'
              }),
            diagnosedYear: Joi.number()
              .integer()
              .min(1900)
              .max(new Date().getFullYear())
              .optional()
              .messages({
                'number.min': 'Invalid diagnosis year',
                'number.max': 'Diagnosis year cannot be in the future'
              })
          })
        )
        .max(10)
        .optional()
        .messages({
          'array.max': 'Cannot have more than 10 medical history entries'
        }),

      currentMedications: Joi.array()
        .items(
          Joi.object({
            name: Joi.string()
              .trim()
              .min(2)
              .max(100)
              .required()
              .messages({
                'string.min': 'Medication name must be at least 2 characters long',
                'string.max': 'Medication name cannot exceed 100 characters',
                'any.required': 'Medication name is required'
              }),
            dosage: Joi.string()
              .trim()
              .min(1)
              .max(50)
              .required()
              .messages({
                'string.min': 'Medication dosage is required',
                'string.max': 'Medication dosage cannot exceed 50 characters',
                'any.required': 'Medication dosage is required'
              }),
            frequency: Joi.string()
              .trim()
              .min(1)
              .max(50)
              .required()
              .messages({
                'string.min': 'Medication frequency is required',
                'string.max': 'Medication frequency cannot exceed 50 characters',
                'any.required': 'Medication frequency is required'
              })
          })
        )
        .max(15)
        .optional()
        .messages({
          'array.max': 'Cannot have more than 15 current medications'
        }),

      allergies: Joi.array()
        .items(
          Joi.string()
            .trim()
            .min(2)
            .max(100)
            .messages({
              'string.min': 'Allergy description must be at least 2 characters long',
              'string.max': 'Allergy description cannot exceed 100 characters'
            })
        )
        .max(10)
        .optional()
        .messages({
          'array.max': 'Cannot have more than 10 allergies'
        }),

      socialHistory: Joi.object({
        smoking: Joi.string()
          .valid('Never', 'Former', 'Current', 'Unknown')
          .optional()
          .messages({
            'any.only': 'Smoking status must be Never, Former, Current, or Unknown'
          }),
        alcohol: Joi.string()
          .valid('Never', 'Occasional', 'Regular', 'Heavy', 'Unknown')
          .optional()
          .messages({
            'any.only': 'Alcohol status must be Never, Occasional, Regular, Heavy, or Unknown'
          }),
        occupation: Joi.string()
          .trim()
          .max(100)
          .optional()
          .messages({
            'string.max': 'Occupation cannot exceed 100 characters'
          })
      }).optional()
    }).required().messages({
      'any.required': 'Patient information is required'
    }),

    diagnosticTests: Joi.array()
      .items(
        Joi.object({
          name: Joi.string()
            .trim()
            .min(2)
            .max(150)
            .required()
            .messages({
              'string.min': 'Test name must be at least 2 characters long',
              'string.max': 'Test name cannot exceed 150 characters',
              'any.required': 'Test name is required'
            }),
          result: Joi.string()
            .trim()
            .min(1)
            .max(500)
            .required()
            .messages({
              'string.min': 'Test result is required',
              'string.max': 'Test result cannot exceed 500 characters',
              'any.required': 'Test result is required'
            }),
          normalRange: Joi.string()
            .trim()
            .max(100)
            .optional()
            .messages({
              'string.max': 'Normal range cannot exceed 100 characters'
            }),
          unit: Joi.string()
            .trim()
            .max(20)
            .optional()
            .messages({
              'string.max': 'Unit cannot exceed 20 characters'
            }),
          isAbnormal: Joi.boolean()
            .optional()
        })
      )
      .max(20)
      .optional()
      .messages({
        'array.max': 'Cannot have more than 20 diagnostic tests'
      }),

    vitalSigns: Joi.object({
      bloodPressure: Joi.string()
        .pattern(/^\d{2,3}\/\d{2,3}\s?(mmHg)?$/i)
        .optional()
        .messages({
          'string.pattern.base': 'Invalid blood pressure format. Use format: 120/80 mmHg'
        }),
      heartRate: Joi.string()
        .pattern(/^\d{2,3}\s?(bpm)?$/i)
        .optional()
        .messages({
          'string.pattern.base': 'Invalid heart rate format. Use format: 72 bpm'
        }),
      temperature: Joi.string()
        .pattern(/^\d{2,3}\.?\d?\s?(°C|C)?$/i)
        .optional()
        .messages({
          'string.pattern.base': 'Invalid temperature format. Use format: 36.5°C'
        }),
      oxygenSaturation: Joi.string()
        .pattern(/^\d{2,3}%?$/i)
        .optional()
        .messages({
          'string.pattern.base': 'Invalid oxygen saturation format. Use format: 98%'
        }),
      respiratoryRate: Joi.string()
        .pattern(/^\d{1,2}\s?(\/min)?$/i)
        .optional()
        .messages({
          'string.pattern.base': 'Invalid respiratory rate format. Use format: 16/min'
        }),
      weight: Joi.string()
        .pattern(/^\d{2,3}\.?\d?\s?(kg)?$/i)
        .optional()
        .messages({
          'string.pattern.base': 'Invalid weight format. Use format: 70kg'
        }),
      height: Joi.string()
        .pattern(/^\d{2,3}\s?(cm)?$/i)
        .optional()
        .messages({
          'string.pattern.base': 'Invalid height format. Use format: 175cm'
        })
    }).optional(),

    correctDiagnosis: Joi.object({
      primary: Joi.string()
        .trim()
        .min(3)
        .max(200)
        .required()
        .messages({
          'string.min': 'Primary diagnosis must be at least 3 characters long',
          'string.max': 'Primary diagnosis cannot exceed 200 characters',
          'any.required': 'Primary diagnosis is required'
        }),
      secondary: Joi.array()
        .items(
          Joi.string()
            .trim()
            .min(3)
            .max(200)
            .messages({
              'string.min': 'Secondary diagnosis must be at least 3 characters long',
              'string.max': 'Secondary diagnosis cannot exceed 200 characters'
            })
        )
        .max(5)
        .optional()
        .messages({
          'array.max': 'Cannot have more than 5 secondary diagnoses'
        }),
      icdCode: Joi.string()
        .pattern(/^[A-Z]\d{2}\.?\d?$/i)
        .optional()
        .messages({
          'string.pattern.base': 'Invalid ICD code format. Use format: A00.1'
        })
    }).required().messages({
      'any.required': 'Correct diagnosis is required'
    }),

    differentialDiagnosis: Joi.array()
      .items(
        Joi.object({
          diagnosis: Joi.string()
            .trim()
            .min(3)
            .max(200)
            .required()
            .messages({
              'string.min': 'Differential diagnosis must be at least 3 characters long',
              'string.max': 'Differential diagnosis cannot exceed 200 characters',
              'any.required': 'Differential diagnosis is required'
            }),
          probability: Joi.string()
            .valid('High', 'Medium', 'Low')
            .optional()
            .messages({
              'any.only': 'Probability must be High, Medium, or Low'
            }),
          reasoning: Joi.string()
            .trim()
            .max(300)
            .optional()
            .messages({
              'string.max': 'Reasoning cannot exceed 300 characters'
            })
        })
      )
      .min(1)
      .max(8)
      .optional()
      .messages({
        'array.min': 'At least one differential diagnosis is recommended',
        'array.max': 'Cannot have more than 8 differential diagnoses'
      }),

    treatment: Joi.object({
      immediate: Joi.array()
        .items(
          Joi.string()
            .trim()
            .min(3)
            .max(200)
            .messages({
              'string.min': 'Treatment must be at least 3 characters long',
              'string.max': 'Treatment cannot exceed 200 characters'
            })
        )
        .max(10)
        .optional()
        .messages({
          'array.max': 'Cannot have more than 10 immediate treatments'
        }),
      longTerm: Joi.array()
        .items(
          Joi.string()
            .trim()
            .min(3)
            .max(200)
            .messages({
              'string.min': 'Treatment must be at least 3 characters long',
              'string.max': 'Treatment cannot exceed 200 characters'
            })
        )
        .max(10)
        .optional()
        .messages({
          'array.max': 'Cannot have more than 10 long-term treatments'
        }),
      medications: Joi.array()
        .items(
          Joi.object({
            name: Joi.string()
              .trim()
              .min(2)
              .max(100)
              .required()
              .messages({
                'string.min': 'Medication name must be at least 2 characters long',
                'string.max': 'Medication name cannot exceed 100 characters',
                'any.required': 'Medication name is required'
              }),
            dosage: Joi.string()
              .trim()
              .min(1)
              .max(50)
              .required()
              .messages({
                'string.min': 'Medication dosage is required',
                'string.max': 'Medication dosage cannot exceed 50 characters',
                'any.required': 'Medication dosage is required'
              }),
            frequency: Joi.string()
              .trim()
              .min(1)
              .max(50)
              .required()
              .messages({
                'string.min': 'Medication frequency is required',
                'string.max': 'Medication frequency cannot exceed 50 characters',
                'any.required': 'Medication frequency is required'
              }),
            duration: Joi.string()
              .trim()
              .max(50)
              .optional()
              .messages({
                'string.max': 'Duration cannot exceed 50 characters'
              })
          })
        )
        .max(15)
        .optional()
        .messages({
          'array.max': 'Cannot have more than 15 medications'
        }),
      lifestyle: Joi.array()
        .items(
          Joi.string()
            .trim()
            .min(3)
            .max(200)
            .messages({
              'string.min': 'Lifestyle recommendation must be at least 3 characters long',
              'string.max': 'Lifestyle recommendation cannot exceed 200 characters'
            })
        )
        .max(10)
        .optional()
        .messages({
          'array.max': 'Cannot have more than 10 lifestyle recommendations'
        })
    }).optional(),

    learningPoints: Joi.array()
      .items(
        Joi.object({
          topic: Joi.string()
            .trim()
            .min(3)
            .max(100)
            .required()
            .messages({
              'string.min': 'Learning point topic must be at least 3 characters long',
              'string.max': 'Learning point topic cannot exceed 100 characters',
              'any.required': 'Learning point topic is required'
            }),
          content: Joi.string()
            .trim()
            .min(10)
            .max(500)
            .required()
            .messages({
              'string.min': 'Learning point content must be at least 10 characters long',
              'string.max': 'Learning point content cannot exceed 500 characters',
              'any.required': 'Learning point content is required'
            }),
          category: Joi.string()
            .valid('Pathophysiology', 'Diagnosis', 'Treatment', 'Prevention', 'Prognosis', 'Other')
            .optional()
            .messages({
              'any.only': 'Category must be one of: Pathophysiology, Diagnosis, Treatment, Prevention, Prognosis, Other'
            })
        })
      )
      .max(10)
      .optional()
      .messages({
        'array.max': 'Cannot have more than 10 learning points'
      }),

    tags: Joi.array()
      .items(
        Joi.string()
          .trim()
          .min(2)
          .max(50)
          .messages({
            'string.min': 'Tag must be at least 2 characters long',
            'string.max': 'Tag cannot exceed 50 characters'
          })
      )
      .max(10)
      .optional()
      .messages({
        'array.max': 'Cannot have more than 10 tags'
      })
  }),

  // Update case validation (all fields optional)
  updateCase: Joi.object({
    title: Joi.string()
      .trim()
      .min(3)
      .max(200)
      .optional()
      .messages({
        'string.min': 'Case title must be at least 3 characters long',
        'string.max': 'Case title cannot exceed 200 characters'
      }),

    description: Joi.string()
      .trim()
      .min(10)
      .max(2000)
      .optional()
      .messages({
        'string.min': 'Case description must be at least 10 characters long',
        'string.max': 'Case description cannot exceed 2000 characters'
      }),

    departmentId: Joi.string()
      .valid('cardiology', 'neurology', 'endocrinology', 'pulmonology', 'emergency', 'gastroenterology', 'psychiatry', 'dermatology')
      .optional()
      .messages({
        'any.only': 'Invalid department. Must be one of: cardiology, neurology, endocrinology, pulmonology, emergency, gastroenterology, psychiatry, dermatology'
      }),

    difficulty: Joi.string()
      .valid('Beginner', 'Intermediate', 'Advanced')
      .optional()
      .messages({
        'any.only': 'Difficulty must be Beginner, Intermediate, or Advanced'
      }),

    estimatedTime: Joi.number()
      .integer()
      .min(5)
      .max(120)
      .optional()
      .messages({
        'number.min': 'Estimated time must be at least 5 minutes',
        'number.max': 'Estimated time cannot exceed 120 minutes'
      }),

    isActive: Joi.boolean()
      .optional()
  }).min(1).messages({
    'object.min': 'At least one field must be provided for update'
  }),

  // Query parameter validation for listing cases
  listCases: Joi.object({
    page: Joi.number()
      .integer()
      .min(1)
      .optional()
      .default(1)
      .messages({
        'number.min': 'Page must be at least 1'
      }),

    limit: Joi.number()
      .integer()
      .min(1)
      .max(100)
      .optional()
      .default(10)
      .messages({
        'number.min': 'Limit must be at least 1',
        'number.max': 'Limit cannot exceed 100'
      }),

    departmentId: Joi.string()
      .valid('cardiology', 'neurology', 'endocrinology', 'pulmonology', 'emergency', 'gastroenterology', 'psychiatry', 'dermatology')
      .optional()
      .messages({
        'any.only': 'Invalid department filter'
      }),

    difficulty: Joi.string()
      .valid('Beginner', 'Intermediate', 'Advanced')
      .optional()
      .messages({
        'any.only': 'Difficulty filter must be Beginner, Intermediate, or Advanced'
      }),

    search: Joi.string()
      .trim()
      .min(2)
      .max(100)
      .optional()
      .messages({
        'string.min': 'Search term must be at least 2 characters long',
        'string.max': 'Search term cannot exceed 100 characters'
      }),

    isCompleted: Joi.boolean()
      .optional(),

    isActive: Joi.boolean()
      .optional(),

    sortBy: Joi.string()
      .valid('createdAt', 'title', 'difficulty', 'estimatedTime', 'stats.views', 'stats.completions')
      .optional()
      .default('createdAt')
      .messages({
        'any.only': 'Sort field must be one of: createdAt, title, difficulty, estimatedTime, stats.views, stats.completions'
      }),

    sortOrder: Joi.string()
      .valid('asc', 'desc')
      .optional()
      .default('desc')
      .messages({
        'any.only': 'Sort order must be asc or desc'
      })
  }),

  // Diagnosis submission validation
  submitDiagnosis: Joi.object({
    diagnosis: Joi.string()
      .trim()
      .min(3)
      .max(200)
      .required()
      .messages({
        'string.min': 'Diagnosis must be at least 3 characters long',
        'string.max': 'Diagnosis cannot exceed 200 characters',
        'any.required': 'Diagnosis is required'
      }),

    reasoning: Joi.string()
      .trim()
      .min(10)
      .max(1000)
      .optional()
      .messages({
        'string.min': 'Reasoning must be at least 10 characters long',
        'string.max': 'Reasoning cannot exceed 1000 characters'
      }),

    timeSpent: Joi.number()
      .integer()
      .min(1)
      .max(7200) // 2 hours max
      .optional()
      .messages({
        'number.min': 'Time spent must be at least 1 minute',
        'number.max': 'Time spent cannot exceed 2 hours (7200 minutes)'
      })
  }),

  // Bulk import validation
  bulkImport: Joi.object({
    cases: Joi.array()
      .items(
        Joi.object({
          title: Joi.string().trim().min(3).max(200).required(),
          description: Joi.string().trim().min(10).max(2000).required(),
          departmentId: Joi.string().valid('cardiology', 'neurology', 'endocrinology', 'pulmonology', 'emergency', 'gastroenterology', 'psychiatry', 'dermatology').required(),
          difficulty: Joi.string().valid('Beginner', 'Intermediate', 'Advanced').required(),
          estimatedTime: Joi.number().integer().min(5).max(120).required(),
          symptoms: Joi.array().items(Joi.string().trim().min(2).max(100)).min(1).max(20).required(),
          patientInfo: Joi.object({
            age: Joi.number().integer().min(0).max(150).required(),
            gender: Joi.string().valid('Male', 'Female', 'Other').required()
          }).required(),
          correctDiagnosis: Joi.object({
            primary: Joi.string().trim().min(3).max(200).required()
          }).required()
        })
      )
      .min(1)
      .max(50)
      .required()
      .messages({
        'array.min': 'At least one case is required',
        'array.max': 'Cannot import more than 50 cases at once',
        'any.required': 'Cases array is required'
      })
  })
};

/**
 * Generic validation middleware factory for cases
 * @param {string} schemaName - Name of the schema to validate against
 * @param {string} source - Source of data to validate ('body', 'query', 'params')
 * @returns {Function} Express middleware function
 */
const validateCase = (schemaName, source = 'body') => {
  return (req, res, next) => {
    const schema = caseSchemas[schemaName];
    
    if (!schema) {
      return res.status(500).json({
        success: false,
        message: 'Validation schema not found',
        error: `Schema '${schemaName}' does not exist`
      });
    }

    const dataToValidate = req[source];
    const { error, value } = schema.validate(dataToValidate, {
      abortEarly: false, // Return all validation errors
      stripUnknown: true, // Remove unknown fields
      allowUnknown: false // Don't allow unknown fields
    });

    if (error) {
      const errorMessages = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message,
        value: detail.context?.value
      }));

      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errorMessages,
        errorCount: errorMessages.length
      });
    }

    // Replace the original data with validated data
    req[source] = value;
    next();
  };
};

/**
 * Specific case validation middlewares
 */
const caseValidationMiddleware = {
  validateCreateCase: validateCase('createCase'),
  validateUpdateCase: validateCase('updateCase'),
  validateListCases: validateCase('listCases', 'query'),
  validateSubmitDiagnosis: validateCase('submitDiagnosis'),
  validateBulkImport: validateCase('bulkImport')
};

module.exports = {
  validateCase,
  caseValidationMiddleware,
  caseSchemas
};