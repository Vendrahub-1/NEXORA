# Authentication and profiles

The customer application uses Auth.js with GitHub OAuth and a Prisma-backed database session. OAuth secrets and the database URL must be supplied through environment variables; never commit real credentials.

## Database setup

1. Copy `.env.example` to `.env`.
2. Generate an Auth.js secret and set `AUTH_SECRET`.
3. Create a GitHub OAuth application and set `AUTH_GITHUB_ID` and `AUTH_GITHUB_SECRET`.
4. Set a PostgreSQL `DATABASE_URL`.
5. Run `npm run db:generate` and `npm run db:migrate`.

## Authorization model

Every user has a `CUSTOMER` or `ADMIN` role. The default role is `CUSTOMER`. Administrator promotion must be performed explicitly in the database or by a reviewed administrative process; no public endpoint promotes users.

Protected customer routes are enforced by middleware. Profile access is also enforced server-side through `app/api/profile/route.ts`. Administrator API access is checked using the session role in `app/api/admin/status/route.ts`.

## Security policies

- Database sessions are stored in PostgreSQL.
- OAuth callbacks and session state are handled by Auth.js.
- Customer profile writes are limited to the authenticated user.
- Administrator checks return 401 for unauthenticated requests and 403 for non-administrators.
- Profile input is length-limited and locale values should be allow-listed before production use.
- Admin promotion, CSRF protections, audit logs, account recovery, MFA, rate limiting, and secret rotation remain deployment requirements.
