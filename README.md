# ATA CRM - Backend

Backend (API + Socket.io + Prisma) for ATA CRM.

##  Scripts
- dev: `npm run dev`
- build: `npm run build`
- start: `npm run start`
- lint: `npm run lint`

##  Requirements
- Node.js 20+
- PostgreSQL connection string in `.env` -> `DATABASE_URL`
- `NEXTAUTH_SECRET` (32+ chars)
- `NEXTAUTH_URL` (backend URL)
- `PORT` (default 3005)

##  Environment Variables
```
DATABASE_URL=postgresql://...
NEXTAUTH_SECRET=your-secret
NEXTAUTH_URL=https://your-backend-url.com
PORT=3005
NODE_ENV=production
CORS_ORIGIN=https://your-frontend-url.com
```

##  Database
- Prisma schema in `prisma/schema.prisma`
- Run migrations: `npx prisma migrate deploy`

##  Real-time
- Socket.io server initialized in `server.ts`

##  Security
- NextAuth (Credentials)
- CSRF helpers in `lib/csrf.ts`
- Security headers in `middleware.ts` and `next.config.ts`

##  Deployment
- Recommended: Railway (backend) + Supabase (DB)
- Set env vars before deploy

