import { PrismaClient } from '@prisma/client';

// This is a workaround for TypeScript to recognize the global prisma variable
declare const global: {
  prisma?: PrismaClient;
};

// Prevent multiple instances of Prisma Client in development
const prismaClient = global.prisma || new PrismaClient();

if (process.env.NODE_ENV === 'development') {
  global.prisma = prismaClient;
}

export default prismaClient;
