# OpsPilot — Project Description and Application Architecture

## Project description

OpsPilot is a full-stack Cloud Operations and Deployment Intelligence Platform. It provides a centralized web workspace for organizing software projects, registering application services, recording deployment activity, tracking operational incidents and viewing dashboard summaries.

It is designed as an operations-management application rather than a cloud infrastructure control plane. Deployment entries are records stored by the application; the current implementation does not execute deployments or connect to an external CI/CD provider. Service status and metrics are stored application data/demo values rather than live telemetry collected from cloud resources.

## Implemented feature areas

| Feature | Current implementation |
|---|---|
| Authentication | User registration and login, bcrypt password hashing, JWT issuance and protected API routes |
| Dashboard | Aggregated operational information presented through dashboard views/charts |
| Projects | Create, list, search/paginate and delete the signed-in user's projects |
| Services | Create and list services belonging to the user's projects; update service status and metrics |
| Deployments | Create and list deployment records associated with owned projects |
| Incidents | Create and list incident records; update incident status |
| Audit trail | Selected project, service, incident and deployment operations write audit events |
| Health endpoint | API process health response at `GET /api/health` |

## Technology stack

### Frontend
- React 18
- Vite 6
- React Router
- Axios
- Recharts
- Lucide React

### Backend
- Node.js (ES modules)
- Express 4
- Mongoose 8
- Zod request validation
- JSON Web Token authentication
- bcryptjs password hashing
- Helmet, CORS and express-rate-limit
- Morgan request logging
- dotenv environment configuration

### Database
- MongoDB, accessed through Mongoose models and indexes

## Architecture

OpsPilot uses a client-server architecture with a React single-page application, an Express REST API and MongoDB persistence.

```mermaid
flowchart TB
  U[User / Browser]
  subgraph C[Frontend — React + Vite]
    P[Pages and Components]
    R[React Router]
    AX[Axios API Client]
    CH[Dashboard Charts — Recharts]
    P --> R
    P --> CH
    R --> AX
  end
  subgraph S[Backend — Node.js + Express]
    MW[Security, CORS, JSON and Rate Limit Middleware]
    RT[REST Route Modules]
    AU[JWT Authentication]
    Z[Zod Validation]
    MD[Mongoose Models]
    AL[Selected Audit Events]
    MW --> RT
    RT --> AU
    RT --> Z
    AU --> MD
    Z --> MD
    RT --> AL
  end
  DB[(MongoDB)]
  U --> P
  AX --> MW
  MD --> DB
```

## Request lifecycle

1. The user performs an action in the React interface.
2. The client sends an HTTP request through Axios.
3. Express applies configured security, CORS, JSON parsing, logging and rate-limiting middleware.
4. Protected routes verify the JWT.
5. Zod validates request payloads where route schemas are defined.
6. Route handlers enforce ownership checks for relevant project resources and use Mongoose models.
7. MongoDB persists or retrieves documents.
8. Express returns a JSON response and the frontend updates its view.

## Main data models

| Model | Purpose |
|---|---|
| User | Name, email, password hash and role |
| Project | Project name/key, description, environment and owner |
| Service | Service name, project, environment, status, uptime, latency, CPU and memory values |
| Deployment | Version, environment, status, project, commit, notes, creator and completion time |
| Incident | Title, description, severity, status, related service, assignee and creator |
| AuditLog | Selected activity events |

## API modules

All API routes are mounted under `/api`:
- `/auth` — register, login and current-user details
- `/dashboard` — dashboard information
- `/projects` — project records
- `/services` — service records and metrics
- `/incidents` — incident records and status updates
- `/deployments` — deployment records
- `/health` — API health check

See [api-documentation.md](api-documentation.md) for request examples and [INSTALLATION.md](INSTALLATION.md) for setup.

## Security design

- Passwords are hashed with bcryptjs before storage.
- JWTs protect authenticated API routes.
- Zod schemas validate supported request payloads.
- Helmet applies HTTP security headers.
- CORS uses the configured frontend origin.
- Express rate limiting is applied to the API.
- MongoDB URI and JWT secret are read from environment variables.
- Ownership checks scope relevant project resources to the authenticated user.

## Known architecture boundaries

- No live cloud provider telemetry integration.
- No actual cloud deployment execution, CI/CD pipeline trigger or rollback automation.
- Service metric values are application-managed/demo values.
- Audit logging covers selected events, not a complete compliance-grade audit trail.
- Role-based access control and automated test coverage can be extended further.
