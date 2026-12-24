# Backend container deployment

This Compose setup runs the Express API and MongoDB locally. It is a reproducible development/deployment baseline, not a production security certification. The current UI is not bundled into this backend container.

## Required secrets

Set both secrets in the shell before running Compose. Do not commit them or put them in frontend code.

PowerShell:

```powershell
$env:JWT_SECRET = python -c "import secrets; print(secrets.token_urlsafe(48))"
$env:ADMIN_BOOTSTRAP_SECRET = python -c "import secrets; print(secrets.token_urlsafe(48))"
$env:CORS_ORIGINS = "http://localhost:3000"
docker compose up --build
```

macOS/Linux:

```bash
export JWT_SECRET="$(python -c 'import secrets; print(secrets.token_urlsafe(48))')"
export ADMIN_BOOTSTRAP_SECRET="$(python -c 'import secrets; print(secrets.token_urlsafe(48))')"
export CORS_ORIGINS="http://localhost:3000"
docker compose up --build
```

API health check: `http://localhost:5000/health`.

## Limits before public production

- Generate and commit a package-lock.json, then switch the Docker build to `npm ci`.
- Use TLS termination, managed secrets, database authentication, encrypted backups and a monitored restore test.
- Use a distributed rate limiter for multi-instance deployment.
- Complete the migration/reset procedure in `server/SECURITY_REVIEW.md` before loading legacy admin records.
- Run integration tests against a real isolated MongoDB service and independently review auth, payment, and customer-data handling.
