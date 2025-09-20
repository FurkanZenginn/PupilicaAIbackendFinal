const mongoose = require('mongoose');

const caseSchema = new mongoose.Schema({
  // Unique identifier for the case
  caseId: {
    type: String,
    unique: true,
    required: true,
    default: function() {
      return `case_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }
  },

  // Basic case information
  title: {
    type: String,
    required: [true, 'Case title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },

  description: {
    type: String,
    required: [true, 'Case description is required'],
    trim: true,
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },

  // Department classification
  departmentId: {
    type: String,
    required: [true, 'Department is required'],
    enum: {
      values: ['cardiology', 'neurology', 'endocrinology', 'pulmonology', 'emergency', 'gastroenterology', 'psychiatry', 'dermatology'],
      message: 'Invalid department. Must be one of: cardiology, neurology, endocrinology, pulmonology, emergency, gastroenterology, psychiatry, dermatology'
    }
  },

  departmentName: {
    type: String,
    required: true,
    enum: {
      values: ['Kardiyoloji', 'Nöroloji', 'Endokrinoloji', 'Göğüs Hastalıkları', 'Acil Tıp', 'Gastroenteroloji', 'Psikiyatri', 'Dermatoloji'],
      message: 'Invalid department name'
    }
  },

  // Difficulty and time estimation
  difficulty: {
    type: String,
    required: [true, 'Difficulty level is required'],
    enum: {
      values: ['Beginner', 'Intermediate', 'Advanced'],
      message: 'Difficulty must be Beginner, Intermediate, or Advanced'
    }
  },

  estimatedTime: {
    type: Number,
    required: [true, 'Estimated time is required'],
    min: [5, 'Estimated time must be at least 5 minutes'],
    max: [120, 'Estimated time cannot exceed 120 minutes']
  },

  // Clinical presentation
  symptoms: [{
    type: String,
    trim: true,
    maxlength: [100, 'Each symptom cannot exceed 100 characters']
  }],

  // Patient information
  patientInfo: {
    age: {
      type: Number,
      required: [true, 'Patient age is required'],
      min: [0, 'Age cannot be negative'],
      max: [150, 'Age cannot exceed 150']
    },
    gender: {
      type: String,
      required: [true, 'Patient gender is required'],
      enum: {
        values: ['Male', 'Female', 'Other'],
        message: 'Gender must be Male, Female, or Other'
      }
    },
    medicalHistory: [{
      condition: {
        type: String,
        trim: true,
        maxlength: [100, 'Medical condition cannot exceed 100 characters']
      },
      diagnosedYear: {
        type: Number,
        min: [1900, 'Invalid diagnosis year'],
        max: [new Date().getFullYear(), 'Diagnosis year cannot be in the future']
      }
    }],
    currentMedications: [{
      name: {
        type: String,
        trim: true,
        maxlength: [100, 'Medication name cannot exceed 100 characters']
      },
      dosage: {
        type: String,
        trim: true,
        maxlength: [50, 'Dosage cannot exceed 50 characters']
      },
      frequency: {
        type: String,
        trim: true,
        maxlength: [50, 'Frequency cannot exceed 50 characters']
      }
    }],
    allergies: [{
      type: String,
      trim: true,
      maxlength: [100, 'Allergy description cannot exceed 100 characters']
    }],
    socialHistory: {
      smoking: {
        type: String,
        enum: ['Never', 'Former', 'Current', 'Unknown'],
        default: 'Unknown'
      },
      alcohol: {
        type: String,
        enum: ['Never', 'Occasional', 'Regular', 'Heavy', 'Unknown'],
        default: 'Unknown'
      },
      occupation: {
        type: String,
        trim: true,
        maxlength: [100, 'Occupation cannot exceed 100 characters']
      }
    }
  },

  // Diagnostic tests and results
  diagnosticTests: [{
    name: {
      type: String,
      required: [true, 'Test name is required'],
      trim: true,
      maxlength: [150, 'Test name cannot exceed 150 characters']
    },
    result: {
      type: String,
      required: [true, 'Test result is required'],
      trim: true,
      maxlength: [500, 'Test result cannot exceed 500 characters']
    },
    normalRange: {
      type: String,
      trim: true,
      maxlength: [100, 'Normal range cannot exceed 100 characters']
    },
    unit: {
      type: String,
      trim: true,
      maxlength: [20, 'Unit cannot exceed 20 characters']
    },
    isAbnormal: {
      type: Boolean,
      default: false
    }
  }],

  // Vital signs
  vitalSigns: {
    bloodPressure: {
      type: String,
      trim: true,
      match: [/^\d{2,3}\/\d{2,3}\s?(mmHg)?$/i, 'Invalid blood pressure format. Use format: 120/80 mmHg']
    },
    heartRate: {
      type: String,
      trim: true,
      match: [/^\d{2,3}\s?(bpm)?$/i, 'Invalid heart rate format. Use format: 72 bpm']
    },
    temperature: {
      type: String,
      trim: true,
      match: [/^\d{2,3}\.?\d?\s?(°C|C)?$/i, 'Invalid temperature format. Use format: 36.5°C']
    },
    oxygenSaturation: {
      type: String,
      trim: true,
      match: [/^\d{2,3}%?$/i, 'Invalid oxygen saturation format. Use format: 98%']
    },
    respiratoryRate: {
      type: String,
      trim: true,
      match: [/^\d{1,2}\s?(\/min)?$/i, 'Invalid respiratory rate format. Use format: 16/min']
    },
    weight: {
      type: String,
      trim: true,
      match: [/^\d{2,3}\.?\d?\s?(kg)?$/i, 'Invalid weight format. Use format: 70kg']
    },
    height: {
      type: String,
      trim: true,
      match: [/^\d{2,3}\s?(cm)?$/i, 'Invalid height format. Use format: 175cm']
    }
  },

  // Physical examination findings
  physicalExamination: {
    general: {
      type: String,
      trim: true,
      maxlength: [500, 'General examination cannot exceed 500 characters']
    },
    cardiovascular: {
      type: String,
      trim: true,
      maxlength: [500, 'Cardiovascular examination cannot exceed 500 characters']
    },
    respiratory: {
      type: String,
      trim: true,
      maxlength: [500, 'Respiratory examination cannot exceed 500 characters']
    },
    neurological: {
      type: String,
      trim: true,
      maxlength: [500, 'Neurological examination cannot exceed 500 characters']
    },
    other: {
      type: String,
      trim: true,
      maxlength: [500, 'Other examination findings cannot exceed 500 characters']
    }
  },

  // Diagnosis information
  correctDiagnosis: {
    primary: {
      type: String,
      required: [true, 'Primary diagnosis is required'],
      trim: true,
      maxlength: [200, 'Primary diagnosis cannot exceed 200 characters']
    },
    secondary: [{
      type: String,
      trim: true,
      maxlength: [200, 'Secondary diagnosis cannot exceed 200 characters']
    }],
    icdCode: {
      type: String,
      trim: true,
      match: [/^[A-Z]\d{2}\.?\d?$/i, 'Invalid ICD code format. Use format: A00.1']
    }
  },

  differentialDiagnosis: [{
    diagnosis: {
      type: String,
      required: [true, 'Differential diagnosis is required'],
      trim: true,
      maxlength: [200, 'Differential diagnosis cannot exceed 200 characters']
    },
    probability: {
      type: String,
      enum: ['High', 'Medium', 'Low'],
      default: 'Medium'
    },
    reasoning: {
      type: String,
      trim: true,
      maxlength: [300, 'Reasoning cannot exceed 300 characters']
    }
  }],

  // Treatment and management
  treatment: {
    immediate: [{
      type: String,
      trim: true,
      maxlength: [200, 'Immediate treatment cannot exceed 200 characters']
    }],
    longTerm: [{
      type: String,
      trim: true,
      maxlength: [200, 'Long-term treatment cannot exceed 200 characters']
    }],
    medications: [{
      name: {
        type: String,
        required: [true, 'Medication name is required'],
        trim: true,
        maxlength: [100, 'Medication name cannot exceed 100 characters']
      },
      dosage: {
        type: String,
        required: [true, 'Medication dosage is required'],
        trim: true,
        maxlength: [50, 'Dosage cannot exceed 50 characters']
      },
      frequency: {
        type: String,
        required: [true, 'Medication frequency is required'],
        trim: true,
        maxlength: [50, 'Frequency cannot exceed 50 characters']
      },
      duration: {
        type: String,
        trim: true,
        maxlength: [50, 'Duration cannot exceed 50 characters']
      }
    }],
    lifestyle: [{
      type: String,
      trim: true,
      maxlength: [200, 'Lifestyle recommendation cannot exceed 200 characters']
    }]
  },

  // Educational content
  learningPoints: [{
    topic: {
      type: String,
      required: [true, 'Learning point topic is required'],
      trim: true,
      maxlength: [100, 'Topic cannot exceed 100 characters']
    },
    content: {
      type: String,
      required: [true, 'Learning point content is required'],
      trim: true,
      maxlength: [500, 'Content cannot exceed 500 characters']
    },
    category: {
      type: String,
      enum: ['Pathophysiology', 'Diagnosis', 'Treatment', 'Prevention', 'Prognosis', 'Other'],
      default: 'Other'
    }
  }],

  // Case completion and scoring
  isCompleted: {
    type: Boolean,
    default: false
  },

  maxScore: {
    type: Number,
    default: 100,
    min: [0, 'Max score cannot be negative'],
    max: [1000, 'Max score cannot exceed 1000']
  },

  scoringCriteria: [{
    criterion: {
      type: String,
      required: [true, 'Scoring criterion is required'],
      trim: true,
      maxlength: [100, 'Criterion cannot exceed 100 characters']
    },
    points: {
      type: Number,
      required: [true, 'Points are required'],
      min: [0, 'Points cannot be negative'],
      max: [100, 'Points cannot exceed 100']
    },
    category: {
      type: String,
      enum: ['Diagnosis', 'History', 'Examination', 'Investigation', 'Treatment', 'Other'],
      default: 'Other'
    }
  }],

  // Metadata
  tags: [{
    type: String,
    trim: true,
    maxlength: [50, 'Tag cannot exceed 50 characters']
  }],

  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },

  isActive: {
    type: Boolean,
    default: true
  },

  version: {
    type: Number,
    default: 1,
    min: [1, 'Version must be at least 1']
  },

  lastModified: {
    type: Date,
    default: Date.now
  },

  // Statistics
  stats: {
    views: {
      type: Number,
      default: 0,
      min: [0, 'Views cannot be negative']
    },
    completions: {
      type: Number,
      default: 0,
      min: [0, 'Completions cannot be negative']
    },
    averageScore: {
      type: Number,
      default: 0,
      min: [0, 'Average score cannot be negative'],
      max: [100, 'Average score cannot exceed 100']
    },
    averageTime: {
      type: Number,
      default: 0,
      min: [0, 'Average time cannot be negative']
    }
  }
}, {
  timestamps: true,
  toJSON: { 
    virtuals: true,
    transform: function(doc, ret) {
      delete ret.__v;
      return ret;
    }
  },
  toObject: { virtuals: true }
});

// Virtual for case complexity score
caseSchema.virtual('complexityScore').get(function() {
  let score = 0;
  
  // Base score by difficulty
  const difficultyScores = { 'Beginner': 1, 'Intermediate': 2, 'Advanced': 3 };
  score += difficultyScores[this.difficulty] || 1;
  
  // Add points for number of symptoms
  score += Math.min(this.symptoms.length * 0.2, 2);
  
  // Add points for diagnostic tests
  score += Math.min(this.diagnosticTests.length * 0.3, 3);
  
  // Add points for differential diagnoses
  score += Math.min(this.differentialDiagnosis.length * 0.25, 2);
  
  return Math.round(score * 10) / 10;
});

// Virtual for case status
caseSchema.virtual('status').get(function() {
  if (!this.isActive) return 'Inactive';
  if (this.isCompleted) return 'Completed';
  return 'Active';
});

// Virtual for formatted department
caseSchema.virtual('departmentInfo').get(function() {
  const departmentMap = {
    'cardiology': 'Kardiyoloji',
    'neurology': 'Nöroloji', 
    'endocrinology': 'Endokrinoloji',
    'pulmonology': 'Göğüs Hastalıkları',
    'emergency': 'Acil Tıp',
    'gastroenterology': 'Gastroenteroloji',
    'psychiatry': 'Psikiyatri',
    'dermatology': 'Dermatoloji'
  };
  
  return {
    id: this.departmentId,
    name: departmentMap[this.departmentId] || this.departmentName || 'Bilinmeyen'
  };
});

// Indexes for performance
caseSchema.index({ departmentId: 1, difficulty: 1 });
caseSchema.index({ isActive: 1, createdAt: -1 });
caseSchema.index({ tags: 1 });
caseSchema.index({ 'correctDiagnosis.primary': 'text', title: 'text', description: 'text' });
caseSchema.index({ caseId: 1 }, { unique: true });

// Pre-save middleware
caseSchema.pre('save', function(next) {
  // Update lastModified timestamp
  this.lastModified = new Date();
  
  // Ensure department consistency
  const departmentMap = {
    'cardiology': 'Kardiyoloji',
    'neurology': 'Nöroloji',
    'endocrinology': 'Endokrinoloji', 
    'pulmonology': 'Göğüs Hastalıkları',
    'emergency': 'Acil Tıp',
    'gastroenterology': 'Gastroenteroloji',
    'psychiatry': 'Psikiyatri',
    'dermatology': 'Dermatoloji'
  };
  
  if (this.departmentId && !this.departmentName) {
    this.departmentName = departmentMap[this.departmentId];
  }
  
  next();
});

// Static methods
caseSchema.statics.findByDepartment = function(departmentId, options = {}) {
  const query = { departmentId, isActive: true };
  return this.find(query, null, options);
};

caseSchema.statics.findByDifficulty = function(difficulty, options = {}) {
  const query = { difficulty, isActive: true };
  return this.find(query, null, options);
};

caseSchema.statics.searchCases = function(searchTerm, options = {}) {
  const query = {
    $and: [
      { isActive: true },
      {
        $or: [
          { title: { $regex: searchTerm, $options: 'i' } },
          { description: { $regex: searchTerm, $options: 'i' } },
          { 'correctDiagnosis.primary': { $regex: searchTerm, $options: 'i' } },
          { symptoms: { $elemMatch: { $regex: searchTerm, $options: 'i' } } },
          { tags: { $elemMatch: { $regex: searchTerm, $options: 'i' } } }
        ]
      }
    ]
  };
  return this.find(query, null, options);
};

// Instance methods
caseSchema.methods.incrementViews = function() {
  this.stats.views += 1;
  return this.save();
};

caseSchema.methods.recordCompletion = function(score, timeSpent) {
  this.stats.completions += 1;
  
  // Update average score
  const totalScore = (this.stats.averageScore * (this.stats.completions - 1)) + score;
  this.stats.averageScore = Math.round((totalScore / this.stats.completions) * 100) / 100;
  
  // Update average time
  const totalTime = (this.stats.averageTime * (this.stats.completions - 1)) + timeSpent;
  this.stats.averageTime = Math.round((totalTime / this.stats.completions) * 100) / 100;
  
  return this.save();
};

caseSchema.methods.addTag = function(tag) {
  if (!this.tags.includes(tag)) {
    this.tags.push(tag);
    return this.save();
  }
  return Promise.resolve(this);
};

caseSchema.methods.removeTag = function(tag) {
  this.tags = this.tags.filter(t => t !== tag);
  return this.save();
};

const Case = mongoose.model('Case', caseSchema);

module.exports = Case;