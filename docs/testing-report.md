# OpsPilot testing report

**Important:** Fill in actual results from your own local environment. Do not mark a test as passed until you have run it.

| Test | Expected result | Actual result | Status |
|---|---|---|---|
| API health | HTTP 200 and service name | Not run in this review environment | Pending |
| Register first user | HTTP 201 and admin role on fresh database | Not run in this review environment | Pending |
| Duplicate registration | HTTP 409 | Not run in this review environment | Pending |
| Login valid credentials | HTTP 200 and JWT | Not run in this review environment | Pending |
| Protected route without token | HTTP 401 | Not run in this review environment | Pending |
| Create project | HTTP 201 and persisted record | Not run in this review environment | Pending |
| Create service | HTTP 201 and linked project | Not run in this review environment | Pending |
| Create incident | HTTP 201 and persisted record | Not run in this review environment | Pending |
| Create deployment | HTTP 201 and persisted record | Not run in this review environment | Pending |
| Dashboard metrics | HTTP 200 and persisted aggregates | Not run in this review environment | Pending |
| Server unit tests | All tests pass | `node --test` — 4 tests passed (2026-12-16) | Passed |
| Frontend production build | Vite build succeeds | Not run in this review environment | Pending |

## Local verification commands

Run from the repository root:

```bash
npm run test --workspace server
npm run build --workspace client
```

Record the date, Node/npm versions, database type (local or Atlas), commands, output, and any failures below.

## Review checks completed in the preparation environment

- `node --test` in `server/`: 4 tests passed.
- `node --check` on all 21 backend JavaScript files: passed.
- Frontend production build: not run; dependency installation did not complete in this environment.
- MongoDB-backed API workflows: not run in this review environment; verify locally against your configured database.

## Environment / notes

- Test date: [fill in]
- Node.js version: [fill in]
- npm version: [fill in]
- Database: [local MongoDB / MongoDB Atlas]
- Notes: [fill in]
