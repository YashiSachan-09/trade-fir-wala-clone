# Backend (`backend/`)

Express + TypeScript API for Trade Fair Wala.

## Prerequisites

- Node.js 22+
- MySQL (local or docker-compose from repo root)

## Setup

1. Copy env file:

   ```bash
   cp .env.example .env
   ```

2. Install deps:

   ```bash
   npm install
   ```

3. Prepare database (after MySQL is running):

   ```bash
   npm run migrate
   npm run db:bootstrap-user
   ```

## Run

```bash
npm run dev
```

API default URL: `http://127.0.0.1:4000/api/v1`

## Quality checks

```bash
npm run test
npm run build
```

## Environment variables

Required / important variables are documented in `.env.example`.

- `PORT` - API port (default `4000`)
- `API_PREFIX` - API route prefix (default `/api/v1`)
- `CORS_ORIGIN` - allowed frontend origins; supports single origin or comma-separated list
- `MYSQL_*` - database connection settings
- `JWT_*` - auth token secrets + expiries
- `RAZORPAY_*` - Razorpay payments/webhook credentials
- `SMTP_*` - optional SMTP credentials for password reset OTP emails

### Password reset behavior

- If SMTP is configured, reset OTP is emailed to the user.
- In non-production without SMTP, API returns a `devOtp` value for local testing.

## Deployment notes

- Build with `npm run build`
- Start with `npm run start`
- Set `NODE_ENV=production`
- Set strict `CORS_ORIGIN` to your frontend domain(s)
- Keep secrets in hosting provider env settings, never in git
