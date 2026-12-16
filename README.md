# OpsPilot — Cloud Operations & Deployment Intelligence Platform

OpsPilot is a MERN-stack operations workspace for organizing software projects, registering application services, recording deployment events, and managing incidents. It demonstrates a React frontend, Express REST API, MongoDB persistence, JWT authentication, request validation, and audit logging.

> **Scope and accuracy:** OpsPilot is an assessment/demo application. Service health values are demo values entered in the application; they are not collected from live cloud infrastructure. Deployment records are stored as successful records; the application does not execute CI/CD jobs, deploy infrastructure, or perform rollbacks. The dashboard's 7-day deployment chart is calculated from saved deployment records.

## Features

- Register and sign in with JWT-based authentication.
- First registered account receives the `admin` role; later accounts receive `engineer`.
- Create and list projects, services, incidents, and deployment records.
- Associate services and deployments with projects.
- Track incident severity and lifecycle status through the API.
- Dashboard metrics are calculated from MongoDB records.
- Seven-day deployment activity chart uses persisted deployment timestamps.
- Audit events for selected create/update/delete operations.
- Zod request validation and centralized API error handling.
- Helmet security headers, CORS configuration, and API rate limiting.
- Responsive React dashboard with status indicators and charts.

## Technology stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, React Router |
| UI / charts | Lucide React, Recharts, CSS |
| API | Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| Validation / middleware | Zod, Helmet, CORS, express-rate-limit |
| Testing | Node.js built-in test runner |

## Architecture

```text
React + Vite client
       |
       | Axios / REST / JWT
       v
Express API
  |-- Authentication routes + JWT middleware
  |-- Projects / Services / Incidents / Deployments
  |-- Dashboard aggregation
  |-- Validation + centralized error handling
  |-- Audit logging
       |
       v
MongoDB (Mongoose models)
  |-- User
  |-- Project
  |-- Service
  |-- Incident
  |-- Deployment
  |-- AuditLog
```

See [architecture.md](docs/architecture.md) and [api-documentation.md](docs/api-documentation.md) for additional details.

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- MongoDB local instance or MongoDB Atlas database

## Local setup

1. Clone the repository and open its root folder in VS Code.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create `server/.env` using `server/.env.example` as a template. Set a valid `MONGODB_URI` and a long, unique `JWT_SECRET`. Do not commit `.env` files or share database credentials.
4. Create `client/.env` using `client/.env.example` as a template. The default API URL is `http://localhost:5000/api`.
5. Start the frontend and backend from the project root:

   ```bash
   npm run dev
   ```

6. Open `http://localhost:5173`. Register an account. The first account in a fresh database receives the admin role. The API runs at `http://localhost:5000`.

## Useful commands

```bash
npm install
npm run dev
npm run build --workspace client
npm run test --workspace server
```

Health endpoint: `GET http://localhost:5000/api/health`

## API overview

All endpoints except registration, login, and health require `Authorization: Bearer <token>`.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health check |
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Get current user |
| GET / POST / DELETE | `/api/projects` | List, create, and delete owned projects |
| GET / POST / PATCH | `/api/services` | List/create services; update demo metrics at `/:id/metrics` |
| GET / POST / PATCH | `/api/incidents` | List/create incidents; update status at `/:id/status` |
| GET / POST | `/api/deployments` | List and create deployment records |
| GET | `/api/dashboard` | Dashboard metrics, service health, recent deployments, and 7-day deployment trend |

## Verification checklist

Run these locally before submission and record the real outcome in [testing-report.md](docs/testing-report.md).

- [ ] `GET /api/health` returns HTTP 200.
- [ ] Register a user and verify the first user role is admin on a fresh database.
- [ ] Log in and refresh the page; verify session restoration.
- [ ] Create a project and verify it appears in the project list.
- [ ] Create a service linked to that project.
- [ ] Create an incident and verify it appears in the incident list.
- [ ] Create a deployment and verify the list and dashboard count update.
- [ ] Verify the 7-day deployment chart reflects actual saved records.
- [ ] Try a duplicate email and invalid form values; confirm helpful errors.
- [ ] Call a protected endpoint without a token; expect HTTP 401.
- [ ] Run `npm run test --workspace server`.
- [ ] Run `npm run build --workspace client`.

## Code0 extension activity log

The assessment asks for 3–5 development activities completed with the Code0 VS Code extension. Complete these activities in Code0, independently verify the changes, and then replace the placeholders in [code0-activity-log.md](docs/code0-activity-log.md). Do not report an activity as completed until you have actually performed and checked it.

Extension: https://marketplace.visualstudio.com/items?itemName=frigga.code0

## Screenshots and demo

Add your own screenshots from the running application to `docs/screenshots/` and link them here. Suggested captures:

1. Login / registration screen.
2. Dashboard populated with sample records.
3. Projects and Services lists.
4. Incidents and Deployments lists.

If you create a screen recording, add its shareable URL here after checking its access permissions.

## Known limitations

- Service metrics are demo values; no cloud-provider monitoring integration is configured.
- Deployment creation records a deployment event; no CI/CD runner, cloud deployment, or rollback engine is connected.
- The deployment chart shows saved application deployment records, not external CI/CD telemetry.
- Role assignment exists, but comprehensive role-based authorization and organization/team tenancy need further work before production use.
- Audit logging covers selected operations and is not a complete compliance audit trail.
- Four automated unit tests currently cover pagination utility behavior; broader API integration and frontend tests should be added.

## License

For educational and assessment use.
