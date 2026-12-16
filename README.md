
<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:071A2B,50:087E8B,100:2563EB&height=220&section=header&text=OPSPILOT&fontSize=65&fontColor=FFFFFF&fontAlignY=38&desc=CLOUD%20OPERATIONS%20%26%20DEPLOYMENT%20INTELLIGENCE&descSize=16&descAlignY=60&animation=fadeIn" width="100%" alt="OpsPilot Cloud Operations Banner"/>

<br/>

<img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=18&duration=2600&pause=800&color=38BDF8&center=true&vCenter=true&width=800&lines=ONE+WORKSPACE.+CONNECTED+OPERATIONS.;MANAGE+PROJECTS+%7C+SERVICES+%7C+INCIDENTS;ORGANIZE+DEPLOYMENT+ACTIVITY." alt="Animated tagline"/>

<br/><br/>

<img src="https://img.shields.io/badge/PROJECT-OPSPILOT-0B1F33?style=for-the-badge"/>
<img src="https://img.shields.io/badge/STACK-MERN-087E8B?style=for-the-badge"/>
<img src="https://img.shields.io/badge/DOMAIN-CLOUD%20OPERATIONS-2563EB?style=for-the-badge"/>
<img src="https://img.shields.io/badge/STATUS-DEVELOPMENT-F59E0B?style=for-the-badge"/>

### A centralized workspace for modern application operations.

[Overview](#-01--overview) · [Features](#-02--capabilities) · [Architecture](#-04--architecture) · [Technology](#-05--technology-stack) · [Installation](#-09--installation) · [Roadmap](#-12--roadmap)

</div>

---

<div align="center">

## ◈ THE OPERATIONS COMMAND CENTER

**OBSERVE · ORGANIZE · OPERATE**

</div>

## ◈ 01 — Overview

**OpsPilot** is a full-stack Cloud Operations and Deployment Intelligence Platform built using the MERN stack.

It brings essential application-management workflows into one centralized interface, allowing users to organize projects, register services, track incidents and maintain deployment records.

### The problem we solve

| Challenge | OpsPilot solution |
|---|---|
| Scattered project information | Centralized project management |
| Disorganized service records | Service registry |
| Incident tracking difficulties | Incident management |
| Deployment history fragmentation | Deployment records |
| Limited operational visibility | Dashboard summaries |

## ◈ 02 — Capabilities

<table>
<tr>
<td width="50%" valign="top">

### ◈ 01. Operations Dashboard

- Operational summary cards
- Service status overview
- Recent deployment activity
- Seven-day deployment trends

</td>
<td width="50%" valign="top">

### ◈ 02. Project Management

- Create and manage projects
- Maintain project descriptions
- Organize application resources
- Associate services with projects

</td>
</tr>
<tr>
<td width="50%" valign="top">

### ◈ 03. Service Registry

- Register application services
- Manage environments and statuses
- Associate services with projects
- Store demonstration metrics

</td>
<td width="50%" valign="top">

### ◈ 04. Incident Management

- Create incident records
- Record severity and status
- Update incident status through API
- Maintain incident information

</td>
</tr>
<tr>
<td width="50%" valign="top">

### ◈ 05. Deployment Management

- Create deployment records
- Associate records with projects
- Review deployment history
- Generate dashboard trends

</td>
<td width="50%" valign="top">

### ◈ 06. Authentication

- User registration and login
- JWT authentication
- Password hashing
- Protected API routes

</td>
</tr>
</table>

## ◈ 03 — Application workflow

```mermaid
flowchart TD
    A([User Login]) --> B[Operations Dashboard]
    B --> C[Project Management]
    C --> D[Service Registry]
    D --> E[Incident Management]
    D --> F[Deployment Records]
    E --> G[(MongoDB)]
    F --> G
    G --> H[Dashboard Summaries]
    H --> B
```

## ◈ 04 — Architecture

OpsPilot follows a modular client-server architecture.

```mermaid
flowchart TB
    subgraph FRONTEND["PRESENTATION LAYER"]
        A["React + Vite"]
        B["Pages and Components"]
        C["Axios API Client"]
        A --> B --> C
    end

    subgraph BACKEND["APPLICATION LAYER"]
        D["Node.js + Express"]
        E["JWT Authentication"]
        F["Request Validation"]
        G["Projects / Services / Incidents / Deployments"]
        H["Dashboard Aggregation"]
        D --> E --> F --> G
        G --> H
    end

    subgraph DATABASE["DATA LAYER"]
        I[("MongoDB")]
        J["Mongoose Models"]
        I --- J
    end

    C <-->|"REST / JSON"| D
    G --> J
    H --> J
```

### API request lifecycle

```mermaid
sequenceDiagram
    actor User
    participant UI as React
    participant API as Express
    participant Auth as JWT Middleware
    participant DB as MongoDB

    User->>UI: Submit operation
    UI->>API: REST request
    API->>Auth: Verify token
    Auth-->>API: Authorization result
    API->>DB: Read or write record
    DB-->>API: Return result
    API-->>UI: JSON response
    UI-->>User: Update interface
```

## ◈ 05 — Technology stack

<div align="center">

<img src="https://skillicons.dev/icons?i=react,vite,js,nodejs,express,mongodb,html,css,git,github,vscode" alt="Technology stack"/>

</div>

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, React Router |
| Styling | CSS |
| Charts | Recharts |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| Validation | Zod |
| Security | Helmet, CORS, express-rate-limit |
| API client | Axios |
| Testing | Node.js test runner |

## ◈ 06 — Data model

```mermaid
erDiagram
    USER ||--o{ PROJECT : owns
    PROJECT ||--o{ SERVICE : contains
    PROJECT ||--o{ DEPLOYMENT : records
    USER ||--o{ INCIDENT : creates
    USER ||--o{ AUDITLOG : generates

    USER {
      ObjectId id
      string name
      string email
      string passwordHash
      string role
    }
    PROJECT {
      ObjectId id
      string name
      string description
    }
    SERVICE {
      ObjectId id
      string name
      string environment
      string status
    }
    INCIDENT {
      ObjectId id
      string title
      string severity
      string status
    }
    DEPLOYMENT {
      ObjectId id
      string version
      string status
    }
```

## ◈ 07 — Security and engineering

- JWT authentication for protected endpoints.
- Password hashing using bcryptjs.
- Basic admin and engineer role assignment.
- Request validation using Zod.
- Helmet security headers.
- Configured CORS.
- API rate limiting.
- Centralized error handling.
- Audit events for selected operations.

## ◈ 08 — API reference

Protected endpoints require:

`Authorization: Bearer <token>`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| POST | `/api/auth/register` | Register account |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Current user |
| GET / POST / DELETE | `/api/projects` | Project operations |
| GET / POST / PATCH | `/api/services` | Service operations |
| GET / POST / PATCH | `/api/incidents` | Incident operations |
| GET / POST | `/api/deployments` | Deployment records |
| GET | `/api/dashboard` | Dashboard summaries |

See [`API Documentation`](docs/api-documentation.md).

## ◈ 09 — Installation

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm
- MongoDB or MongoDB Atlas
- Git

### Step 1 — Clone

```bash
git clone https://github.com/kishoreb13/OpsPilot.git
cd OpsPilot
```

### Step 2 — Install dependencies

```bash
npm install
```

### Step 3 — Configure backend

Create `server/.env`:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/opspilot
JWT_SECRET=replace_with_a_long_random_secret
```

Create `client/.env` using `client/.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

Never commit credentials or `.env` files.

### Step 4 — Run

```bash
npm run dev
```

| Application | Address |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:5000 |

On a fresh database, the first registered account receives the admin role; subsequent accounts receive the engineer role.

## ◈ 10 — Testing

```bash
npm run test --workspace server
```

```bash
npm run build --workspace client
```

```bash
curl http://localhost:5000/api/health
```

The current automated unit tests cover pagination utility behavior. Broader integration tests remain future work.

## ◈ 11 — Repository structure

```text
OpsPilot/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles.css
│   └── package.json
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── utils/
│   ├── test/
│   └── package.json
├── docs/
│   ├── api-documentation.md
│   ├── architecture.md
│   ├── code0-activity-log.md
│   └── testing-report.md
├── .gitignore
├── package.json
└── README.md
```

## ◈ 12 — Screenshots and demo

Add genuine screenshots from your running application to `docs/screenshots/`.

Recommended screenshots:

| File | Content |
|---|---|
| `dashboard.png` | Main dashboard |
| `projects.png` | Project management |
| `services.png` | Service registry |
| `incidents.png` | Incident management |
| `deployments.png` | Deployment history |
| `login.png` | Login screen |

Example:

```md
![OpsPilot Dashboard](docs/screenshots/dashboard.png)
```

## ◈ 13 — Roadmap

| Area | Current implementation | Future improvement |
|---|---|---|
| Dashboard | Database-backed summaries | Live telemetry |
| Monitoring | Demo metrics | Monitoring integration |
| Deployments | Saved deployment records | CI/CD integration |
| Rollbacks | Not implemented | Rollback orchestration |
| Authorization | Basic role assignment | Granular RBAC |
| Audit | Selected events | Audit review UI |
| Testing | Pagination unit tests | Integration tests |

**Transparency:** Deployment records are currently stored in MongoDB; they do not execute real infrastructure deployments or CI/CD pipelines. Service metrics are demonstration values, not live cloud telemetry.

## ◈ 14 — Project documentation

- [API Documentation](docs/api-documentation.md)
- [Architecture](docs/architecture.md)
- [Testing Report](docs/testing-report.md)
- [Code0 Activity Log](docs/code0-activity-log.md)

Record Code0 activities only after completing and independently verifying them.

## ◈ 15 — Developer

<div align="center">

<img src="https://github.com/kishoreb13.png" width="110" alt="GitHub profile avatar"/>

### KISHORE B.

**Computer Science & Design | Full-Stack Development**

Interested in building practical web applications, backend systems and software products.

<a href="https://github.com/kishoreb13">
<img src="https://img.shields.io/badge/GitHub-kishoreb13-181717?style=for-the-badge&logo=github"/>
</a>

<a href="https://github.com/kishoreb13/OpsPilot">
<img src="https://img.shields.io/badge/PROJECT-OpsPilot-087E8B?style=for-the-badge"/>
</a>

</div>

---

<div align="center">

### OPSPILOT

**OBSERVE · ORGANIZE · OPERATE**

<sub>Built with React, Node.js, Express and MongoDB.</sub>

</div>
