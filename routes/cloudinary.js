const express = require('express');
const cloudinaryController = require('../controllers/cloudinaryController');
const { authenticateToken } = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimiter');
const multer = require('multer');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const fileFilter = (req, file, cb) => {
  // Accept image and video files
  if (file.mimetype.startsWith('image/') || file.mimetype.startsWith('video/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image and video files are allowed'), false);
  }
};

const upload = multer({ 
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 50 * 1024 * 1024 // 50MB limit
  }
});

/**
 * Cloudinary Routes
 */

// Upload file
router.post('/upload',
  authLimiter,
  authenticateToken,
  upload.single('file'),
  cloudinaryController.uploadFile
);

// Delete file
router.delete('/:publicId',
  authLimiter,
  authenticateToken,
  cloudinaryController.deleteFile
);

// Get file details
router.get('/:publicId',
  authLimiter,
  authenticateToken,
  cloudinaryController.getFileDetails
);

// Generate transformed URL
router.post('/generate-url',
  authLimiter,
  authenticateToken,
  cloudinaryController.generateUrl
);

module.exports = router;