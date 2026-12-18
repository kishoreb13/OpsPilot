<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&height=220&color=0:050816,45:111B3D,100:5B21B6&text=OPSPILOT&fontColor=FFFFFF&fontSize=64&fontAlignY=38&desc=CLOUD%20OPERATIONS%20%2F%20DEPLOYMENT%20INTELLIGENCE&descAlignY=60&descSize=15&animation=fadeIn" width="100%" alt="OpsPilot — Cloud Operations and Deployment Intelligence Platform" />

<a href="https://opspilot-omega.vercel.app/">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=19&duration=2800&pause=700&color=8B9CFF&center=true&vCenter=true&width=720&lines=OBSERVE.+ORGANIZE.+OPERATE.;One+workspace.+Clearer+operations.;Projects+%7C+Services+%7C+Deployments+%7C+Incidents" alt="Animated OpsPilot tagline" />
</a>

<br/>

<a href="https://opspilot-omega.vercel.app/"><img src="https://img.shields.io/badge/LAUNCH-LIVE%20APPLICATION-7C3AED?style=for-the-badge&logo=vercel&logoColor=white" alt="Launch live application" /></a>
<a href="https://github.com/kishoreb13/OpsPilot"><img src="https://img.shields.io/badge/SOURCE-GITHUB-111827?style=for-the-badge&logo=github&logoColor=white" alt="GitHub repository" /></a>
<a href="https://opspilot-api-kkew.onrender.com/api/health"><img src="https://img.shields.io/badge/API-HEALTH%20CHECK-0F766E?style=for-the-badge&logo=render&logoColor=white" alt="API health endpoint" /></a>

<br/><br/>

<img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=111827" alt="React 18" />
<img src="https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 6" />
<img src="https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node and Express" />
<img src="https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB and Mongoose" />
<img src="https://img.shields.io/badge/JWT-Authentication-000000?style=flat-square&logo=jsonwebtokens&logoColor=white" alt="JWT authentication" />

<br/><br/>

**A command-center-inspired workspace for the moving parts of software operations.**

*Track the work. Understand the state. Keep the signal clear.*

</div>

---

## ◈ The OpsPilot universe

OpsPilot is a full-stack operations management platform built around a simple idea: project information, service records, deployment history and incidents should be visible from one workspace.

The visual direction takes inspiration from futuristic anime command centers and cyberpunk interfaces: dark surfaces, electric violet accents, sharp information hierarchy and layered system diagrams. The implementation remains a practical React + Express + MongoDB application.

<table>
<tr>
<td width="50%" valign="top">

### ◉ OBSERVE
Understand the current operational picture through dashboard summaries, service states and recent activity.

</td>
<td width="50%" valign="top">

### ◈ ORGANIZE
Keep projects and application services structured with ownership-aware records.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### ⬡ OPERATE
Record deployment activity and follow incidents through their status lifecycle.

</td>
<td width="50%" valign="top">

### ⌘ SECURE
Use password hashing, JWT-protected routes, request validation and API security middleware.

</td>
</tr>
</table>

## ◈ Feature deck

| Module | What it does |
|---|---|
| **Operations dashboard** | Summarizes project, service, deployment and incident information with visual charts. |
| **Project control** | Creates, lists, searches/paginates and deletes a user's project records. |
| **Service registry** | Registers services against owned projects and stores service status and metric values. |
| **Deployment history** | Creates and lists deployment records linked to projects. |
| **Incident tracking** | Creates incidents, records severity and updates incident status. |
| **Authentication** | Registers and authenticates users with bcrypt password hashing and JWTs. |
| **Audit events** | Records selected project, service, incident and deployment activities. |

> **Scope clarity:** OpsPilot currently manages operational records. Deployment entries do not trigger real cloud deployments or CI/CD pipelines, and service metrics are stored/demo values rather than live infrastructure telemetry.

## ◈ System architecture — layered command flow

<div align="center">

```mermaid
flowchart TB
    U(["◉ OPERATOR"])
    subgraph FRONT["01  PRESENTATION / REACT + VITE"]
      UI["Dashboard & Feature Pages"]
      ROUTER["React Router"]
      AXIOS["Axios API Client"]
      UI --> ROUTER --> AXIOS
    end
    subgraph API["02  APPLICATION / NODE + EXPRESS"]
      SEC["Security Middleware"]
      AUTH["JWT Authentication"]
      VAL["Zod Validation"]
      ROUTES["REST Route Modules"]
      AUDIT["Selected Audit Events"]
      SEC --> AUTH --> VAL --> ROUTES
      ROUTES --> AUDIT
    end
    subgraph DATA["03  PERSISTENCE / MONGODB"]
      ODM["Mongoose Models"]
      DB[("MongoDB Collections")]
      ODM --> DB
    end
    U --> UI
    AXIOS --> SEC
    ROUTES --> ODM

    classDef user fill:#17142f,stroke:#a78bfa,color:#fff,stroke-width:2px
    classDef front fill:#101f3d,stroke:#60a5fa,color:#eff6ff
    classDef api fill:#21143d,stroke:#c084fc,color:#faf5ff
    classDef data fill:#102d2a,stroke:#34d399,color:#ecfdf5
    class U user
    class UI,ROUTER,AXIOS front
    class SEC,AUTH,VAL,ROUTES,AUDIT api
    class ODM,DB data
```

</div>

### Request sequence

```mermaid
sequenceDiagram
    autonumber
    actor Operator
    participant Client as React + Axios
    participant Server as Express API
    participant Store as MongoDB

    Operator->>Client: Perform an operation
    Client->>Server: HTTP request + JWT when required
    Server->>Server: Middleware, authentication, validation
    Server->>Store: Read or write through Mongoose
    Store-->>Server: Document / query result
    Server-->>Client: JSON response
    Client-->>Operator: Updated interface
```

## ◈ Technology matrix

| Layer | Tools | Responsibility |
|---|---|---|
| Frontend | React 18, Vite 6 | SPA and user interface |
| Navigation | React Router | Client-side routes |
| API communication | Axios | HTTP requests |
| Visualization | Recharts | Dashboard charts |
| UI icons | Lucide React | Interface iconography |
| Backend | Node.js, Express 4 | REST API and application logic |
| Data layer | MongoDB, Mongoose 8 | Document persistence and schemas |
| Authentication | JWT, bcryptjs | Token authentication and password hashing |
| Validation | Zod | Request payload validation |
| Security | Helmet, CORS, express-rate-limit | HTTP headers, cross-origin policy and rate limiting |
| Logging/config | Morgan, dotenv | Request logs and environment configuration |

## ◈ API gateway

Base URL (local): `http://localhost:5000/api`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | API health response |
| POST | `/auth/register` | Register account |
| POST | `/auth/login` | Authenticate account |
| GET | `/auth/me` | Current authenticated user |
| GET / POST | `/projects` | List or create projects |
| DELETE | `/projects/:id` | Delete project |
| GET / POST | `/services` | List or create services |
| PATCH | `/services/:id/metrics` | Update service metrics |
| GET / POST | `/incidents` | List or create incidents |
| PATCH | `/incidents/:id/status` | Update incident status |
| GET / POST | `/deployments` | List or create deployment records |
| GET | `/dashboard` | Dashboard information |

Protected endpoints require:

```http
Authorization: Bearer <JWT_TOKEN>
```

More details and sample request bodies: [API documentation](docs/api-documentation.md).

## ◈ Quick start — boot the system locally

### Requirements
- Node.js 20.19+ or 22.12+
- npm
- MongoDB Atlas or a local MongoDB instance
- Git

### 1. Clone

```bash
git clone https://github.com/kishoreb13/OpsPilot.git
cd OpsPilot
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure the backend

Create `server/.env`:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
CLIENT_URL=http://localhost:5173
```

Use your own database credentials and a strong unique secret. Do not commit the `.env` file.

### 4. Start both applications

```bash
npm run dev
```

| Service | Local URL |
|---|---|
| Frontend | [http://localhost:5173](https://opspilot-omega.vercel.app/?utm_source=chatgpt.com) |
| Backend | [http://localhost:5000](https://opspilot-api-kkew.onrender.com/?utm_source=chatgpt.com) |
| API health | [http://localhost:5000/api/health](https://opspilot-api-kkew.onrender.com/api/health?utm_source=chatgpt.com) |

For detailed setup and troubleshooting, see [Installation Guide](docs/INSTALLATION.md).

## ◈ Verification bay

Run from the repository root:

```bash
# Backend test suite
npm run test --workspace server

# Frontend production build
npm run build --workspace client
```

See [Testing Report](docs/testing-report.md) for recorded checks, pending verification and known limitations. Do not treat a pending test as passed until it has been run.

## ◈ Demo sequence

A short walkthrough for reviewers:

1. Sign in using a test account.
2. Explore the operations dashboard.
3. Create or inspect a project.
4. Register a service and review its stored metrics.
5. Create a deployment record.
6. Create an incident and update its status.

**Live environment:** [Open OpsPilot](https://opspilot-omega.vercel.app/)

**Screenshots and recording checklist:** [Demo Guide](docs/DEMO.md). Add genuine screenshots under `docs/screenshots/`; no placeholder evidence is presented as a real capture.

## ◈ Security & engineering notes

- Passwords are hashed using bcryptjs.
- JWT middleware protects authenticated routes.
- Zod schemas validate supported request payloads.
- Helmet adds HTTP security headers.
- CORS is configured using the frontend origin.
- API requests are rate-limited.
- Database credentials and JWT secrets are read from environment variables.
- Relevant project resources are scoped to the authenticated owner in backend routes.

## ◈ Current boundaries / next evolution

| Current boundary | Possible next step |
|---|---|
| Service metrics are application-managed values | Integrate cloud-provider telemetry |
| Deployment records only | Connect CI/CD providers and deployment execution |
| No automated rollback | Add controlled rollback workflows |
| Selected audit events | Expand audit coverage and retention |
| Limited automated coverage | Add API integration and browser E2E tests |
| Basic operational roles | Expand granular role and team permissions |

## ◈ Code0-assisted development notes

The repository includes a Code0 activity guide with five concrete review tasks: architecture exploration, authentication review, deployment-flow tracing, validation/error-handling review and test/documentation planning.

The guide distinguishes suggested activities from completed work. Record only actual Code0 prompts, changes and independently verified results.

→ [Code0 activity log](docs/code0-activity-log.md)

## ◈ Project documentation

| Resource | Description |
|---|---|
| [Architecture](docs/architecture.md) | Project scope, modules, architecture and security design |
| [Installation](docs/INSTALLATION.md) | Environment setup and local execution |
| [API notes](docs/api-documentation.md) | Endpoint details and example payloads |
| [Testing report](docs/testing-report.md) | Verification matrix and known limitations |
| [Code0 activity log](docs/code0-activity-log.md) | AI-assisted engineering activity guide |
| [Demo guide](docs/DEMO.md) | Walkthrough and screenshot checklist |

---

<div align="center">

### ◈ OPERATIONS, IN FOCUS.

**OPSPILOT** · Observe the signal. Organize the system. Operate with clarity.

<a href="https://opspilot-omega.vercel.app/">
  <img src="https://img.shields.io/badge/ENTER%20THE%20COMMAND%20CENTER-7C3AED?style=for-the-badge&logo=vercel&logoColor=white" alt="Enter OpsPilot" />
</a>

<br/><br/>

<sub>Built with React, Node.js, Express and MongoDB · A full-stack cloud operations management project</sub>

</div>
