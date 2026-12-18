# OpsPilot — Testing Report

## Test approach

Testing is split into backend unit tests, frontend production compilation, API endpoint checks and end-to-end workflows using MongoDB. A test is marked **Passed** only where an actual result is available. Tests not executed in the current review environment remain **Pending** and must be run against the deployed or local environment before submission.

## Verification evidence available from the project review

| Check | Recorded result | Status |
|---|---|---|
| Backend Node.js test suite | 4 tests passed using `node --test` in `server/` (recorded 2026-12-16) | Passed (recorded) |
| Backend JavaScript syntax | `node --check` on 21 backend JavaScript files (recorded 2026-12-16) | Passed (recorded) |
| Frontend production build | Dependency installation/build was not completed in that review environment | Pending |
| MongoDB-backed API workflows | Not executed in that review environment | Pending |
| Deployed user-interface walkthrough | Must be captured from the live application for assessment evidence | Pending evidence |

These are historical review results, not a claim that the commands were rerun as part of this documentation update.

## Recommended test matrix

| Test | Steps | Expected result | Status |
|---|---|---|---|
| API health | GET `/api/health` | HTTP 200 with `success: true` and service name | Pending local/deployed verification |
| Registration validation | POST registration with malformed email or short password | Validation error (4xx); no account created | Pending |
| Register first user | Register against a fresh test database | HTTP 201 and admin role for first account | Pending |
| Duplicate registration | Register same email twice | HTTP 409 conflict | Pending |
| Login valid credentials | POST valid email/password | HTTP 200 and JWT response | Pending |
| Login invalid credentials | POST wrong password | HTTP 401 | Pending |
| Protected route without token | Request a protected endpoint without Authorization header | HTTP 401 | Pending |
| Create project | Authenticated POST with valid project fields | HTTP 201 and persisted project | Pending |
| Project ownership | Attempt to access another user's project resources | Access is denied or resource is not found | Pending |
| Create service | Create service for an owned project | HTTP 201 and persisted service | Pending |
| Update service metrics | PATCH metrics with valid values | Updated service response | Pending |
| Create incident | Create incident with valid title and severity | HTTP 201 and persisted incident | Pending |
| Update incident status | PATCH incident status | Updated incident response | Pending |
| Create deployment record | Create deployment for an owned project | HTTP 201 and persisted deployment record | Pending |
| Dashboard | Request dashboard with valid token | HTTP 200 and dashboard data | Pending |
| Frontend build | Run Vite production build | Build completes successfully | Pending current verification |

## Commands

Run from the repository root:

```bash
npm install
npm run test --workspace server
npm run build --workspace client
```

For syntax checks of backend source files, run `node --check <file>` for each backend JavaScript file. For API checks, use the local base URL `http://localhost:5000/api` and a test account.

## API validation example

The following PowerShell example checks that invalid registration data is rejected. Run it only against a test environment:

```powershell
$body = @{ name = "A"; email = "invalid"; password = "1" } | ConvertTo-Json -Compress
try {
  Invoke-WebRequest -UseBasicParsing -Uri "http://localhost:5000/api/auth/register" -Method POST -ContentType "application/json" -Body $body
} catch {
  Write-Host "Expected validation response:" $_.Exception.Message
}
```

The expected outcome is a client error response. Confirm the actual HTTP status and response body in the terminal; do not treat merely running the command as a pass.

## Known limitations

1. Deployment management stores deployment metadata and status records. It does not execute deployments, trigger external CI/CD pipelines or perform infrastructure rollback.
2. Service health/uptime/latency/CPU/memory fields are application-managed/demo metrics, not measurements collected from live cloud resources.
3. There is no connected cloud-provider monitoring integration in the current scope.
4. Audit logging records selected application actions and is not a complete compliance or tamper-evident audit system.
5. Automated backend tests exist, but frontend component, browser end-to-end, load and security penetration coverage can be expanded.
6. Production readiness depends on correctly configured environment variables, CORS origin, MongoDB access controls, HTTPS and hosting configuration.

## Record the final local run

Fill this section with actual details after running the commands above:

- Date/time:
- Node.js version (`node --version`):
- npm version (`npm --version`):
- Database used (local MongoDB / Atlas):
- Backend test command and exact result:
- Frontend build command and exact result:
- API checks performed and HTTP statuses:
- Known failures or observations:

Do not remove pending statuses until the corresponding checks have been performed and their results captured.
