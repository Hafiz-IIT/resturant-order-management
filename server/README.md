# Restaurant Order Management Backend

Node.js / Express API with MongoDB persistence.

## Setup

1. Install a supported Node.js LTS release.
2. Run `npm install` in this directory.
3. Copy `.env.example` to `.env`.
4. Set a MongoDB URI, a random JWT secret of at least 32 characters, and a separate random bootstrap token.
5. Start with `npm start`; run the built-in tests with `npm test`.

Never commit `.env`, credentials, or production database dumps.

## First administrator

The first administrator is created once through `POST /api/admins/bootstrap`. Supply `x-admin-bootstrap-token` matching `ADMIN_BOOTSTRAP_TOKEN`, and a JSON body containing `username`, `password` (at least 12 characters), and optional `email`. Bootstrap closes after the first admin exists.

Passwords are hashed with bcrypt before persistence. Existing legacy plaintext admin passwords are upgraded to bcrypt on a successful login; rotate credentials after migration if the old database was exposed.

## Authentication

Log in through `POST /api/admins/login` with username and password. The response contains a one-hour JWT. Send it as `Authorization: Bearer <token>`.

Admin listing, menu creation, order listing, and order-status updates require a valid JWT. Public menu reads, order creation, and feedback submission remain available to support the customer workflow.

## Endpoints

- `GET /api/menu` — public menu
- `POST /api/menu` — authenticated menu creation
- `POST /api/orders` — customer order creation
- `GET /api/orders` — authenticated order listing
- `PATCH /api/orders/:id/status` — authenticated status update
- `POST /api/feedback` — feedback submission
- `POST /api/admins/bootstrap` — one-time token-protected first-admin creation
- `POST /api/admins/login` — administrator login
- `GET /api/admins` — authenticated admin listing; passwords are never returned

## Remaining deployment work

This is a student software project, not a production deployment. Before public deployment, configure restrictive CORS origins, TLS, rate limits and monitoring; review customer-data retention and access policies; and run dependency/security scans. The static bootstrap secret is a one-time setup control, not a substitute for a managed identity system.
