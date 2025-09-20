const mongoose = require('mongoose');
const logger = require('../config/logger');

/**
 * Advanced health check middleware
 */
const healthCheck = async (req, res) => {
  const startTime = Date.now();
  
  try {
    // Check database connection
    const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
    
    // Check memory usage
    const memoryUsage = process.memoryUsage();
    
    // Check uptime
    const uptime = process.uptime();
    
    // Response time
    const responseTime = Date.now() - startTime;
    
    const healthData = {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      service: 'aihackathon-backend',
      version: '1.0.0',
      uptime: `${Math.floor(uptime / 60)} minutes`,
      database: {
        status: dbStatus,
        name: mongoose.connection.name || 'unknown'
      },
      memory: {
        rss: `${Math.round(memoryUsage.rss / 1024 / 1024)} MB`,
        heapUsed: `${Math.round(memoryUsage.heapUsed / 1024 / 1024)} MB`,
        heapTotal: `${Math.round(memoryUsage.heapTotal / 1024 / 1024)} MB`,
        external: `${Math.round(memoryUsage.external / 1024 / 1024)} MB`
      },
      performance: {
        responseTime: `${responseTime}ms`
      }
    };
    
    // Determine overall health status
    if (dbStatus === 'disconnected') {
      healthData.status = 'unhealthy';
      return res.status(503).json({
        success: false,
        message: 'Service is unhealthy',
        data: healthData
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Service is healthy',
      data: healthData
    });
    
  } catch (error) {
    logger.error('Health check failed:', error);
    
    res.status(503).json({
      success: false,
      message: 'Health check failed',
      data: {
        status: 'unhealthy',
        timestamp: new Date().toISOString(),
        error: error.message
      }
    });
  }
};

module.exports = { healthCheck };