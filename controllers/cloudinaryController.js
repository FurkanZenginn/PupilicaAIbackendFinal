const { catchAsync } = require('../middleware/errorHandler');
const { cloudinaryService } = require('../services');
const logger = require('../config/logger');

/**
 * Cloudinary Controller - Handle media upload and management
 */
class CloudinaryController {
  /**
   * Upload file to Cloudinary
   * POST /api/v1/cloudinary/upload
   */
  uploadFile = catchAsync(async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: 'No file uploaded'
        });
      }

      const options = {
        folder: req.body.folder || 'uploads',
        resourceType: req.body.resourceType || 'auto',
        publicId: req.body.publicId,
        overwrite: req.body.overwrite === 'true',
        invalidate: req.body.invalidate !== 'false'
      };

      const result = await cloudinaryService.uploadFile(req.file, options);

      res.status(200).json({
        success: true,
        message: 'File uploaded successfully',
        data: result.data
      });
    } catch (error) {
      logger.error('Cloudinary upload error:', error);
      res.status(500).json({
        success: false,
        message: 'File upload failed',
        error: error.message
      });
    }
  });

  /**
   * Delete file from Cloudinary
   * DELETE /api/v1/cloudinary/:publicId
   */
  deleteFile = catchAsync(async (req, res) => {
    try {
      const { publicId } = req.params;

      if (!publicId) {
        return res.status(400).json({
          success: false,
          message: 'Public ID is required'
        });
      }

      const result = await cloudinaryService.deleteFile(publicId);

      res.status(200).json({
        success: true,
        message: 'File deleted successfully',
        data: result.data
      });
    } catch (error) {
      logger.error('Cloudinary delete error:', error);
      res.status(500).json({
        success: false,
        message: 'File deletion failed',
        error: error.message
      });
    }
  });

  /**
   * Get file details from Cloudinary
   * GET /api/v1/cloudinary/:publicId
   */
  getFileDetails = catchAsync(async (req, res) => {
    try {
      const { publicId } = req.params;

      if (!publicId) {
        return res.status(400).json({
          success: false,
          message: 'Public ID is required'
        });
      }

      const result = await cloudinaryService.getFileDetails(publicId);

      res.status(200).json({
        success: true,
        message: 'File details retrieved successfully',
        data: result.data
      });
    } catch (error) {
      logger.error('Cloudinary get file details error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve file details',
        error: error.message
      });
    }
  });

  /**
   * Generate transformed image URL
   * POST /api/v1/cloudinary/generate-url
   */
  generateUrl = catchAsync(async (req, res) => {
    try {
      const { publicId, transformations, resourceType } = req.body;

      if (!publicId) {
        return res.status(400).json({
          success: false,
          message: 'Public ID is required'
        });
      }

      let url;
      if (resourceType === 'video') {
        url = cloudinaryService.generateVideoUrl(publicId, transformations);
      } else {
        url = cloudinaryService.generateImageUrl(publicId, transformations);
      }

      res.status(200).json({
        success: true,
        message: 'URL generated successfully',
        data: {
          url
        }
      });
    } catch (error) {
      logger.error('Cloudinary URL generation error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to generate URL',
        error: error.message
      });
    }
  });
}

module.exports = new CloudinaryController();