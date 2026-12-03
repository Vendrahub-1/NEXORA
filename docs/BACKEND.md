# Backend and database foundation

The customer Next.js application now has a PostgreSQL/Prisma foundation for product categories and products. No sample inventory is inserted. Categories are inactive and products are drafts by default, so data is not exposed until explicitly published and the category activated.

## Local setup

1. Copy `.env.example` to `.env` and set `DATABASE_URL` to a PostgreSQL database you control.
2. Install dependencies with `npm install`.
3. Generate the Prisma client: `npm run db:generate`.
4. Apply migrations locally: `npm run db:migrate`.
5. Start the customer app with `npm run dev`.

`npm run db:deploy` applies committed migrations in a deployment environment. Back up production data and review migrations before deployment. `npm run db:studio` opens Prisma Studio for local development.

## API

- `GET /api/health` checks database connectivity and returns a generic 503 if the database is unavailable.
- `GET /api/catalog` returns up to 100 published products from active categories. It is read-only and returns a generic 503 on database failure.

Prices are stored as integer minor units with an ISO currency code. No payment credentials or customer personal data are stored by this initial schema.

## Security and scope

These routes are intentionally read-only. There is no admin write API, authentication, authorization, order processing, payment integration, production database credential, or seeded product data. Do not expose administrator actions or deploy the admin frontend as a secure console until an identity provider, server-side role checks, secrets management, and authorization tests are implemented. Configure database access and backups in the target environment; never commit real `.env` files.
