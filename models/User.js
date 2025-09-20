const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const config = require('../config');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      'Please provide a valid email address'
    ]
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters long'],
    select: false // Don't include password in queries by default
  },
  firstName: {
    type: String,
    trim: true,
    maxlength: [50, 'First name cannot exceed 50 characters'],
    default: ''
  },
  lastName: {
    type: String,
    trim: true,
    maxlength: [50, 'Last name cannot exceed 50 characters'],
    default: ''
  },
  schoolName: {
    type: String,
    trim: true,
    maxlength: [100, 'School name cannot exceed 100 characters'],
    default: ''
  },
  department: {
    type: String,
    enum: {
      values: ['', 'Eczacılık', 'Tıp Fakültesi'],
      message: 'Department must be either Eczacılık or Tıp Fakültesi'
    },
    default: ''
  },
  profileCompleted: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastLogin: {
    type: Date
  },
  refreshTokens: [{
    token: {
      type: String,
      required: true
    },
    createdAt: {
      type: Date,
      default: Date.now,
      expires: '7d' // Automatically remove after 7 days
    }
  }]
}, {
  timestamps: true, // Adds createdAt and updatedAt
  toJSON: { 
    virtuals: true,
    transform: function(doc, ret) {
      delete ret.password;
      delete ret.refreshTokens;
      delete ret.__v;
      return ret;
    }
  },
  toObject: { virtuals: true }
});

// Virtual for full name
userSchema.virtual('fullName').get(function() {
  if (this.firstName && this.lastName) {
    return `${this.firstName} ${this.lastName}`;
  }
  if (this.firstName) return this.firstName;
  if (this.lastName) return this.lastName;
  return 'User';
});

// Virtual for profile completion status
userSchema.virtual('isProfileComplete').get(function() {
  return this.firstName && this.lastName && this.schoolName && this.department;
});

// Index for performance
// userSchema.index({ email: 1 }); // Removed duplicate - email already has unique: true
userSchema.index({ createdAt: -1 });

// Pre-save middleware to hash password
userSchema.pre('save', async function(next) {
  // Only hash the password if it has been modified (or is new)
  if (!this.isModified('password')) return next();

  try {
    // Hash password with cost of 12
    const hashedPassword = await bcrypt.hash(this.password, config.security.bcryptSaltRounds);
    this.password = hashedPassword;
    next();
  } catch (error) {
    next(error);
  }
});

// Instance method to check password
userSchema.methods.comparePassword = async function(candidatePassword) {
  try {
    return await bcrypt.compare(candidatePassword, this.password);
  } catch (error) {
    throw new Error('Password comparison failed');
  }
};

// Instance method to add refresh token
userSchema.methods.addRefreshToken = function(token) {
  this.refreshTokens.push({ token });
  return this.save();
};

// Instance method to remove refresh token
userSchema.methods.removeRefreshToken = function(token) {
  this.refreshTokens = this.refreshTokens.filter(
    tokenObj => tokenObj.token !== token
  );
  return this.save();
};

// Instance method to clear all refresh tokens
userSchema.methods.clearRefreshTokens = function() {
  this.refreshTokens = [];
  return this.save();
};

// Static method to find user with password (for authentication)
userSchema.statics.findWithPassword = function(query) {
  return this.findOne(query).select('+password');
};

// Static method to find active users
userSchema.statics.findActive = function(query = {}) {
  return this.find({ ...query, isActive: true });
};

// Method to update last login
userSchema.methods.updateLastLogin = function() {
  this.lastLogin = new Date();
  return this.save();
};

// Method to complete profile
userSchema.methods.completeProfile = function(profileData) {
  this.firstName = profileData.firstName || this.firstName;
  this.lastName = profileData.lastName || this.lastName;
  this.schoolName = profileData.schoolName || this.schoolName;
  this.department = profileData.department || this.department;
  
  // Check if profile is now complete
  this.profileCompleted = !!(this.firstName && this.lastName && this.schoolName && this.department);
  
  return this.save();
};

const User = mongoose.model('User', userSchema);

module.exports = User;