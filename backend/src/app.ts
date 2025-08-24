import express from 'express';
import { Request, Response } from 'express-serve-static-core';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
import emailRouter from './routes/email';
import logsRouter from './routes/logs';

app.use('/api/email', emailRouter);
app.use('/api/logs', logsRouter);

// Health check endpoint
app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({ status: 'ok' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

export default app;
