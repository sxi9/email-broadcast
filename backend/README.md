# Email Broadcast Backend

This is the backend service for the Email Broadcast application, built with Node.js, Express, TypeScript, and Prisma ORM.

## Features

- Send emails to multiple recipients with HTML content
- Track email delivery status and logs
- Export email logs to CSV/Excel format
- Paginated log viewing
- RESTful API endpoints

## Prerequisites

- Node.js 16+ and npm
- PostgreSQL or MySQL database
- Mailtrap account (for email testing)

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and update with your configuration:
   ```bash
   cp .env.example .env
   ```
4. Update the `.env` file with your database and email settings

## Database Setup

1. Run database migrations:
   ```bash
   npx prisma migrate dev --name init
   ```
2. (Optional) Seed the database with test data:
   ```bash
   npx prisma db seed
   ```

## Development

Start the development server:
```bash
npm run dev
```

The server will be available at `http://localhost:4000`

## API Endpoints

- `POST /api/email/send` - Send emails to multiple recipients
- `GET /api/logs` - Get paginated email logs
- `GET /api/logs/export` - Export email logs as CSV/Excel
- `GET /health` - Health check endpoint

## Environment Variables

- `PORT` - Server port (default: 4000)
- `NODE_ENV` - Environment (development/production)
- `DATABASE_URL` - Database connection string
- `SMTP_HOST` - SMTP server host
- `SMTP_PORT` - SMTP server port
- `SMTP_USER` - SMTP username
- `SMTP_PASS` - SMTP password
- `FROM_EMAIL` - Sender email address

## Production

1. Build the application:
   ```bash
   npm run build
   ```
2. Start the production server:
   ```bash
   npm start
   ```

## License

MIT
