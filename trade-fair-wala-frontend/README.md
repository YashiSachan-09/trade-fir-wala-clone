# Frontend (`web/`)

Next.js frontend for Trade Fair Wala.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy environment template:

   ```bash
   cp .env.example .env.local
   ```

3. Start dev server:

   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000).

## API configuration

Frontend communicates with backend over HTTP only.

- `NEXT_PUBLIC_API_BASE_URL`:
  - Default `/api/v1` (recommended in local dev with Next rewrites)
  - Or set full backend URL (example: `https://api.example.com/api/v1`)
- `BACKEND_URL`: used by `next.config.ts` to rewrite `/api/v1/*` in local/dev environments

## Quality checks

```bash
npm run lint
npm run build
```

## Deploy notes

- Typical hosting: Vercel/Netlify
- Configure `NEXT_PUBLIC_API_BASE_URL` to your deployed backend API URL
- If using platform rewrites/proxy, ensure they target backend API
