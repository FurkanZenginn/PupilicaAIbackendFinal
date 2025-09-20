const cloudinary = require('cloudinary').v2;
const logger = require('../config/logger');
const fs = require('fs');

/**
 * Cloudinary Service - Media management and optimization
 * Handles image and video uploads, transformations, and management
 */
class CloudinaryService {
  constructor() {
    // Cloudinary configuration
    this.cloudinary = cloudinary;
    this.cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
      secure: true
    });
  }

  /**
   * Upload file to Cloudinary
   * @param {Object} file - File object from multer
   * @param {Object} options - Upload options
   * @returns {Object} Upload result
   */
  async uploadFile(file, options = {}) {
    try {
      const uploadOptions = {
        folder: options.folder || 'uploads',
        resource_type: options.resourceType || 'auto',
        public_id: options.publicId || undefined,
        overwrite: options.overwrite || false,
        invalidate: options.invalidate || true,
        ...options
      };

      const result = await this.cloudinary.uploader.upload(file.path, uploadOptions);
      
      // Delete local file after upload
      fs.unlinkSync(file.path);
      
      logger.info('File uploaded to Cloudinary', {
        public_id: result.public_id,
        url: result.secure_url,
        resource_type: result.resource_type
      });

      return {
        success: true,
        data: {
          public_id: result.public_id,
          url: result.secure_url,
          original_filename: result.original_filename,
          format: result.format,
          resource_type: result.resource_type,
          bytes: result.bytes,
          width: result.width,
          height: result.height,
          created_at: result.created_at
        }
      };
    } catch (error) {
      logger.error('Cloudinary upload error:', error);
      throw new Error(`Cloudinary upload failed: ${error.message}`);
    }
  }

  /**
   * Delete file from Cloudinary
   * @param {string} publicId - Public ID of the file to delete
   * @returns {Object} Deletion result
   */
  async deleteFile(publicId) {
    try {
      const result = await this.cloudinary.uploader.destroy(publicId);
      
      logger.info('File deleted from Cloudinary', { public_id: publicId });
      
      return {
        success: true,
        data: result
      };
    } catch (error) {
      logger.error('Cloudinary delete error:', error);
      throw new Error(`Cloudinary delete failed: ${error.message}`);
    }
  }

  /**
   * Get file details from Cloudinary
   * @param {string} publicId - Public ID of the file
   * @returns {Object} File details
   */
  async getFileDetails(publicId) {
    try {
      const result = await this.cloudinary.api.resource(publicId);
      
      return {
        success: true,
        data: result
      };
    } catch (error) {
      logger.error('Cloudinary get file details error:', error);
      throw new Error(`Cloudinary get file details failed: ${error.message}`);
    }
  }

  /**
   * Create image transformation URL
   * @param {string} publicId - Public ID of the image
   * @param {Object} transformations - Transformation options
   * @returns {string} Transformed image URL
   */
  generateImageUrl(publicId, transformations = {}) {
    try {
      const url = this.cloudinary.url(publicId, {
        secure: true,
        ...transformations
      });
      
      return url;
    } catch (error) {
      logger.error('Cloudinary URL generation error:', error);
      throw new Error(`Cloudinary URL generation failed: ${error.message}`);
    }
  }

  /**
   * Create video transformation URL
   * @param {string} publicId - Public ID of the video
   * @param {Object} transformations - Transformation options
   * @returns {string} Transformed video URL
   */
  generateVideoUrl(publicId, transformations = {}) {
    try {
      const url = this.cloudinary.video(publicId, {
        secure: true,
        ...transformations
      });
      
      return url;
    } catch (error) {
      logger.error('Cloudinary video URL generation error:', error);
      throw new Error(`Cloudinary video URL generation failed: ${error.message}`);
    }
  }

  /**
   * Create responsive image breakpoints
   * @param {string} publicId - Public ID of the image
   * @param {Object} options - Breakpoint options
   * @returns {Object} Responsive image data
   */
  async generateResponsiveBreakpoints(publicId, options = {}) {
    try {
      const breakpointOptions = {
        create_derived: true,
        bytes_step: options.bytesStep || 20000,
        min_width: options.minWidth || 200,
        max_width: options.maxWidth || 1000,
        max_images: options.maxImages || 5,
        ...options
      };

      const result = await this.cloudinary.api.resource(publicId, {
        responsive_breakpoints: breakpointOptions
      });

      return {
        success: true,
        data: result
      };
    } catch (error) {
      logger.error('Cloudinary responsive breakpoints error:', error);
      throw new Error(`Cloudinary responsive breakpoints failed: ${error.message}`);
    }
  }
}

module.exports = new CloudinaryService();