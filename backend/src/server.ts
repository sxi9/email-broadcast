import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';
import app from './app';

dotenv.config();

const prisma = new PrismaClient();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 4000;
const HOST = process.env.HOST || '0.0.0.0';

// Function to start the server
const startServer = async () => {
  try {
    // Test database connection
    await prisma.$connect();
    console.log('✅ Database connected successfully');

    const server = app.listen(PORT, HOST, () => {
      console.log(`🚀 Server is running on http://${HOST}:${PORT}`);
      console.log(`📧 Email API: http://${HOST}:${PORT}/api/email`);
      console.log(`📋 Logs API: http://${HOST}:${PORT}/api/logs`);
      console.log(`🩺 Health check: http://${HOST}:${PORT}/health`);
    });

    // Handle server errors
    server.on('error', (error: NodeJS.ErrnoException) => {
      if (error.code === 'EADDRINUSE') {
        console.error(`❌ Port ${PORT} is already in use. Please use a different port.`);
      } else {
        console.error('❌ Server error:', error);
      }
      process.exit(1);
    });

    // Handle process termination
    const gracefulShutdown = () => {
      console.log('\n🚦 SIGTERM received. Shutting down gracefully...');
      server.close(async () => {
        console.log('🔌 HTTP server closed');
        await prisma.$disconnect();
        console.log('🔌 Database connection closed');
        console.log('👋 Process terminated');
        process.exit(0);
      });
    };

    process.on('SIGTERM', gracefulShutdown);
    process.on('SIGINT', gracefulShutdown);

  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

// Start the server
startServer();
