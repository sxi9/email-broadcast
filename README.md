# 📧 Email Broadcast System

A robust email broadcasting system built with Node.js, Express, TypeScript, and Prisma.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-View%20Frontend-brightgreen)](https://yourusername.github.io/email-broadcast)

## ✨ Features

- Send emails to multiple recipients
- Track email delivery status
- View and export email logs
- RESTful API endpoints
- Type-safe with TypeScript
- PostgreSQL database with Prisma ORM

## 🚀 Live Demo

Check out the live demo of the frontend: [Live Demo](https://yourusername.github.io/email-broadcast)

## 📋 Prerequisites

- Node.js 16+
- PostgreSQL
- npm or yarn

## 🛠️ Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/email-broadcast.git
   cd email-broadcast/backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   Update the `.env` file with your database credentials and email settings.

4. Run database migrations:
   ```bash
   npx prisma migrate dev --name init
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```



- `POST /api/email/send` - Send emails to multiple recipients
- `GET /api/logs` - Get email logs with pagination
- `GET /api/logs/export` - Export email logs as CSV

## Project Structure

```
backend/
├── prisma/
│   └── schema.prisma    # Database schema
├── src/
│   ├── app.ts           # Express app setup
│   ├── server.ts        # Server entry point
│   ├── routes/          # API routes
│   ├── middleware/      # Custom middleware
│   └── types/           # TypeScript type definitions
├── .env.example         # Example environment variables
└── package.json         # Project dependencies and scripts
```

## Contributing

1. Fork the repository
2. Create a new branch
3. Make your changes
4. Submit a pull request

## License

MIT
