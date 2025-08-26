import express from 'express';
import { Parser } from '@json2csv/plainjs';
import prisma from '../lib/prisma';

// Import types from Express
import type { Request, Response } from 'express-serve-static-core';

// Type for log entries
interface LogEntry {
  id: number;
  subject: string;
  recipientEmail: string;
  status: 'SENT' | 'FAILED';
  errorMessage: string | null;
  batchId: string;
  bodyHtml: string;
  createdAt: Date;
  bodyPreview?: string;
}

// Type for paginated response
interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

// Create router
const logsRouter = express.Router();

// Helper to strip HTML and truncate text
const stripHtml = (html: string, maxLength = 100): string => {
  const stripped = (html || '').replace(/<[^>]*>?/gm, '');
  return stripped.length > maxLength 
    ? stripped.substring(0, maxLength) + '...' 
    : stripped;
};

// Extend Express Request type to include query parameters
interface RequestWithQuery extends Request {
  query: {
    page?: string;
    pageSize?: string;
    format?: string;
  };
}

// Get paginated logs
logsRouter.get('/', async (req: RequestWithQuery, res: Response) => {
  try {
    const page = req.query.page ? parseInt(req.query.page) : 1;
    const pageSize = req.query.pageSize ? parseInt(req.query.pageSize) : 10;
    const skip = (page - 1) * pageSize;

    const [logs, total] = await Promise.all([
      prisma.emailLog.findMany({
        skip,
        take: pageSize,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.emailLog.count(),
    ]);

    // Add a preview of the body (first 100 chars, no HTML)
    const logsWithPreview = logs.map((log: { bodyHtml: string; [key: string]: any }) => ({
      ...log,
      bodyPreview: stripHtml(log.bodyHtml),
    }));

    const totalPages = Math.ceil(total / pageSize);

    const response: PaginatedResponse<LogEntry> = {
      data: logsWithPreview,
      pagination: {
        page,
        pageSize,
        total,
        totalPages,
      },
    };

    res.json(response);
  } catch (error) {
    console.error('Error fetching logs:', error);
    res.status(500).json({ error: 'Failed to fetch logs' });
  }
});

// Export logs as CSV or Excel
logsRouter.get('/export', async (req: RequestWithQuery, res: Response) => {
  try {
    const format = req.query.format || 'csv';
    const logs = await prisma.emailLog.findMany({
      orderBy: { createdAt: 'desc' },
    });

    // Prepare data for export
    const data = logs.map((log: { 
      subject: string; 
      recipientEmail: string; 
      status: string; 
      errorMessage: string | null; 
      batchId: string; 
      bodyHtml: string; 
      createdAt: Date 
    }) => ({
      Subject: log.subject || '',
      RecipientEmail: log.recipientEmail || '',
      Status: log.status || '',
      'Error Message': log.errorMessage || '',
      'Batch ID': log.batchId || '',
      'Sent At': log.createdAt.toISOString(),
      'Body Preview': stripHtml(log.bodyHtml, 200),
    }));

    if (format === 'excel') {
      // For Excel, use tab as delimiter and CRLF as line delimiter
      const parser = new Parser({
        fields: [
          'Subject',
          'RecipientEmail',
          'Status',
          'Error Message',
          'Batch ID',
          'Sent At',
          'Body Preview',
        ],
        delimiter: '\t',
        eol: '\r\n',
      });

      const csv = parser.parse(data);
      res.header('Content-Type', 'text/csv');
      res.attachment('email_logs.csv');
      return res.send(csv);
    }

    // Default to standard CSV
    const parser = new Parser({
      fields: [
        'Subject',
        'RecipientEmail',
        'Status',
        'Error Message',
        'Batch ID',
        'Sent At',
        'Body Preview',
      ],
    });

    const csv = parser.parse(data);
    res.header('Content-Type', 'text/csv');
    res.attachment('email_logs.csv');
    res.send(csv);
  } catch (error) {
    console.error('Error exporting logs:', error);
    res.status(500).json({ error: 'Failed to export logs' });
  }
});

export default logsRouter;
