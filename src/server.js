const mongoose = require('mongoose');
const app = require('./app');

// Configuration
const PORT = process.env.PORT || 3000;
const MONGODB_URL = process.env.MONGODB_URL || 'mongodb://127.0.0.1:27017/sample-logistics-db';

/**
 * Connect to MongoDB database
 */
const connectDatabase = async () => {
  try {
    const options = {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    };

    await mongoose.connect(MONGODB_URL, options);
    console.log('✅ Connected to MongoDB successfully');
    
    // Log database name
    console.log(`📁 Database: ${mongoose.connection.db.databaseName}`);
    
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    
  }
};

/**
 * Handle MongoDB connection events
 */
mongoose.connection.on('disconnected', () => {
  console.warn('⚠️  MongoDB disconnected');
});

mongoose.connection.on('reconnected', () => {
  console.log('🔄 MongoDB reconnected');
});

mongoose.connection.on('error', (error) => {
  console.error('❌ MongoDB error:', error.message);
});

/**
 * Graceful shutdown handling
 */
const gracefulShutdown = (signal) => {
  console.log(`\n📢 Received ${signal}. Starting graceful shutdown...`);
  
  // Close MongoDB connection
  mongoose.connection.close(() => {
    console.log('📁 MongoDB connection closed');
    
    // Exit process
    process.exit(0);
  });
};

// Handle process termination signals
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('💥 Uncaught Exception:', error);
  gracefulShutdown('uncaughtException');
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('💥 Unhandled Rejection at:', promise, 'reason:', reason);
  gracefulShutdown('unhandledRejection');
});

/**
 * Start the server
 */
const startServer = async () => {
  try {
    // Connect to database first
    await connectDatabase();
    
    // Start HTTP server
    const server = app.listen(PORT, () => {
      console.log('🚀 Sample Logistics API Server Started');
      console.log('═'.repeat(50));
      console.log(`🌐 Server URL: http://localhost:${PORT}`);
      console.log(`📚 API Docs: http://localhost:${PORT}/api/docs`);
      console.log(`❤️  Health Check: http://localhost:${PORT}/health`);
      console.log(`🔧 Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log('═'.repeat(50));
      
      // Log available endpoints
      console.log('📡 Available Endpoints:');
      console.log('   • POST /api/samples - Add new sample');
      console.log('   • GET /api/samples/tracking/:id - Track sample');
      console.log('   • POST /api/agents/login - Agent login');
      console.log('   • GET /api/agents/me/samples - Get agent samples');
      console.log('   • PUT /api/samples/:id/collected - Mark collected');
      console.log('   • PUT /api/samples/:id/delay - Report delay');
      console.log('═'.repeat(50));
    });

    // Handle server errors
    server.on('error', (error) => {
      if (error.code === 'EADDRINUSE') {
        console.error(`❌ Port ${PORT} is already in use`);
      } else {
        console.error('❌ Server error:', error.message);
      }
      process.exit(1);
    });

    return server;
    
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

// Start the application
if (require.main === module) {
  startServer();
}

module.exports = { app, startServer };