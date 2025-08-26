import express from 'express';
import { body, validationResult, ValidationChain } from 'express-validator';
import { randomUUID } from 'crypto';
import * as nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import prisma from '../lib/prisma';

// Import types from Express
import type { Request, Response, NextFunction } from 'express-serve-static-core';

// Type for email result
interface EmailResult {
  email: string;
  status: 'SENT' | 'FAILED';
  message: string;
}

// Type for email response
interface EmailResponse {
  success: boolean;
  batchId: string;
  results: EmailResult[];
  error?: string;
}

dotenv.config();

const emailRouter = express.Router();

// Configure nodemailer with Mailtrap SMTP
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '2525'),
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Validation middleware
const validate = (validations: ValidationChain[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    await Promise.all(validations.map(validation => validation.run(req)));
    const errors = validationResult(req);
    if (errors.isEmpty()) {
      return next();
    }
    res.status(400).json({ errors: errors.array() });
  };
};

// Send email to multiple recipients
emailRouter.post(
  '/send',
  validate([
    body('subject').notEmpty().withMessage('Subject is required'),
    body('bodyHtml').notEmpty().withMessage('Email body is required'),
    body('recipients')
      .isArray({ min: 1 })
      .withMessage('At least one recipient is required'),
    body('recipients.*').isEmail().withMessage('Invalid email format'),
  ]),
  async (req: Request, res: Response) => {
    const { subject, bodyHtml, recipients } = req.body as {
      subject: string;
      bodyHtml: string;
      recipients: string[];
    };
    const batchId = randomUUID();
    const results: EmailResult[] = [];

    try {
      // Send emails sequentially
      for (const email of recipients) {
        try {
          await transporter.sendMail({
            from: `"Email Broadcast" <${process.env.FROM_EMAIL}>`,
            to: email,
            subject,
            html: bodyHtml,
          });

          // Log successful send
          await prisma.emailLog.create({
            data: {
              subject,
              recipientEmail: email,
              status: 'SENT',
              errorMessage: null,
              batchId,
              bodyHtml,
            },
          });

          results.push({
            email,
            status: 'SENT',
            message: 'Email sent successfully',
          });
        } catch (error: any) {
          console.error(`Error sending email to ${email}:`, error);
          
          // Log failed attempt
          await prisma.emailLog.create({
            data: {
              subject,
              recipientEmail: email,
              status: 'FAILED',
              errorMessage: error.message,
              batchId,
              bodyHtml,
            },
          });

          results.push({
            email,
            status: 'FAILED',
            message: error.message,
          });
        }
      }

      res.status(200).json({
        success: true,
        batchId,
        results,
      });
    } catch (error: any) {
      console.error('Error processing email send request:', error);
      res.status(500).json({
        success: false,
        batchId,
        results: [],
        error: 'Failed to process email send request',
      });
    }
  }
);

export default emailRouter;
