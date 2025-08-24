// Type definitions for modules without type definitions
declare module 'express' {
  const express: any;
  export = express;
}

declare module 'cors' {
  const cors: any;
  export = cors;
}

declare module 'dotenv' {
  const dotenv: any;
  export = dotenv;
}

declare module 'uuid' {
  const uuid: any;
  export = uuid;
}

declare module 'json2csv' {
  const json2csv: any;
  export = json2csv;
}

declare module 'nodemailer' {
  const nodemailer: any;
  export = nodemailer;
}

// Global type definitions
type PrismaClient = any;
declare const prisma: PrismaClient;

type Request = any;
type Response = any;
type NextFunction = any;

declare module 'express' {
  interface Request {
    user?: any;
  }
}

// Type definitions for our routes
declare module './routes/email' {
  const emailRouter: any;
  export = emailRouter;
}

declare module './routes/logs' {
  const logsRouter: any;
  export = logsRouter;
}

declare module '../lib/prisma' {
  const prisma: PrismaClient;
  export = prisma;
}
