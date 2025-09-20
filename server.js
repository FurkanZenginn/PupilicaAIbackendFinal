const app = require('./app');
const config = require('./config');
const { handleUnhandledRejection } = require('./middleware/errorHandler');
// const websocketService = require('./services/websocketService');

const PORT = config.PORT;

const server = app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📱 Environment: ${config.NODE_ENV}`);
  console.log(`🌐 API Documentation: http://localhost:${PORT}/api-docs`);
  console.log(`🔐 Auth Endpoints: http://localhost:${PORT}/api/v1/auth`);
  console.log(`🧠 AI Endpoints: http://localhost:${PORT}/api/v1/ai`);
  console.log(`⚡ WebSocket: ws://localhost:${PORT}`);
  console.log('✅ Server started successfully');
});

// Initialize WebSocket service
// websocketService.initialize(server);
// console.log('🔌 WebSocket service initialized');

// Handle unhandled promise rejections
handleUnhandledRejection(server);

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('👋 SIGTERM received. Shutting down gracefully');
  server.close(() => {
    console.log('💤 Process terminated');
  });
});

process.on('SIGINT', () => {
  console.log('👋 SIGINT received. Shutting down gracefully');
  server.close(() => {
    console.log('💤 Process terminated');
  });
});