&#x20;\<div align="center">

\<a href="[https://github.com/kishoreb13/OpsPilot](https://github.com/kishoreb13/OpsPilot)">
\<img src="[https://capsule-render.vercel.app/api?type=venom&height=220&color=0:071A2B,35:123E63,70:087E8B,100:2563EB&text=OPSPILOT&fontColor=FFFFFF&fontSize=65&fontAlignY=42&desc=CLOUD%20OPERATIONS%20%26%20DEPLOYMENT%20INTELLIGENCE&descSize=16&descAlignY=65&animation=fadeIn](https://capsule-render.vercel.app/api?type=venom\&height=220\&color=0:071A2B,35:123E63,70:087E8B,100:2563EB\&text=OPSPILOT\&fontColor=FFFFFF\&fontSize=65\&fontAlignY=42\&desc=CLOUD%20OPERATIONS%20%26%20DEPLOYMENT%20INTELLIGENCE\&descSize=16\&descAlignY=65\&animation=fadeIn)" width="100%" alt="OpsPilot"/>
\</a>

\<br/>

\<img src="[https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=19&duration=2500&pause=700&color=38BDF8&center=true&vCenter=true&width=800&lines=THE+COMMAND+CENTER+FOR+APPLICATION+OPERATIONS;MONITOR+%7C+MANAGE+%7C+ORGANIZE+%7C+DEPLOY;One+Platform.+Connected+Operations](https://readme-typing-svg.demolab.com?font=JetBrains+Mono\&weight=600\&size=19\&duration=2500\&pause=700\&color=38BDF8\&center=true\&vCenter=true\&width=800\&lines=THE+COMMAND+CENTER+FOR+APPLICATION+OPERATIONS;MONITOR+%7C+MANAGE+%7C+ORGANIZE+%7C+DEPLOY;One+Platform.+Connected+Operations)." alt="OpsPilot animated tagline"/>

\<br/>\<br/>

\<img src="[https://img.shields.io/badge/PROJECT-OPSPILOT-0B1F33?style=for-the-badge&logo=github&logoColor=white](https://img.shields.io/badge/PROJECT-OPSPILOT-0B1F33?style=for-the-badge\&logo=github\&logoColor=white)"/>
\<img src="[https://img.shields.io/badge/ARCHITECTURE-MERN-087E8B?style=for-the-badge](https://img.shields.io/badge/ARCHITECTURE-MERN-087E8B?style=for-the-badge)"/>
\<img src="[https://img.shields.io/badge/DOMAIN-CLOUD%20OPERATIONS-2563EB?style=for-the-badge](https://img.shields.io/badge/DOMAIN-CLOUD%20OPERATIONS-2563EB?style=for-the-badge)"/>
\<img src="[https://img.shields.io/badge/STATUS-ACTIVE%20DEVELOPMENT-16A085?style=for-the-badge](https://img.shields.io/badge/STATUS-ACTIVE%20DEVELOPMENT-16A085?style=for-the-badge)"/>

\<br/>\<br/>

**A unified workspace to manage projects, services, incidents and deployment activity.**

[Overview](#-01--overview) · [Features](#-02--core-capabilities) · [Architecture](#-04--system-architecture) · [Technology](#-05--technology-stack) · [Installation](#-09--installation) · [Roadmap](#-12--roadmap)

\</div>

---

\<div align="center">

# ◈ THE OPERATIONS COMMAND CENTER

### One workspace. Connected operational workflows.

\</div>

## ◈ 01 — Overview

**OpsPilot** is a full-stack Cloud Operations and Deployment Intelligence Platform developed using the MERN stack.

It brings important application-management activities into one centralized interface, allowing users to organize projects, register services, record incidents and maintain deployment history.

The project demonstrates practical software engineering concepts including REST API design, authentication, database integration, resource management and operational data visualization.

### The problem it addresses

Application-related information is often spread across different tools and workflows. OpsPilot provides a single application to organize these essential operational records.

| Challenge                                   | OpsPilot approach              |
| ------------------------------------------- | ------------------------------ |
| Scattered project information               | Centralized project management |
| Disorganized service records                | Service registry               |
| Difficult incident tracking                 | Incident management            |
| Deployment history scattered across records | Deployment history dashboard   |
| Limited operational overview                | Dashboard summaries and trends |

## ◈ 02 — Core capabilities

\<table>
\<tr>
\<td width="50%" valign="top">

### ◈ 01. Operations Dashboard

- Operational summary cards
- Service status overview
- Recent deployment records
- Seven-day deployment trend

\</td>
\<td width="50%" valign="top">

### ◈ 02. Project Management

- Create and manage projects
- Maintain project descriptions
- Organize project information
- View saved project records

\</td>
\</tr>
\<tr>
\<td width="50%" valign="top">

### ◈ 03. Service Registry

- Register application services
- Associate services with projects
- Manage environments and statuses
- Store demonstration metrics

\</td>
\<td width="50%" valign="top">

### ◈ 04. Incident Management

- Create incident records
- Track severity and status
- Update incident status through the API
- Maintain operational history

\</td>
\</tr>
\<tr>
\<td width="50%" valign="top">

### ◈ 05. Deployment Management

- Create deployment records
- Associate deployments with projects
- Review deployment history
- Generate dashboard trends from saved records

\</td>
\<td width="50%" valign="top">

### ◈ 06. Authentication

- User registration and login
- JWT-based authentication
- Password hashing
- Protected API endpoints

\</td>
\</tr>
\</table>

## ◈ 03 — Platform workflow

```mermaid
flowchart LR
    A([User Login]) --> B[Operations Dashboard]
    B --> C[Manage Projects]
    C --> D[Register Services]
    D --> E[Track Incidents]
    D --> F[Record Deployments]
    E --> G[Operational Records]
    F --> G
    G --> H[(MongoDB)]
    H --> I[Dashboard Summaries]
```

## ◈ 04 — System architecture

OpsPilot follows a modular client-server architecture.

```mermaid
flowchart TB
    subgraph CLIENT["FRONTEND — REACT"]
      A["React UI"]
      B["Components and Pages"]
      C["Axios API Client"]
      A --> B --> C
    end

    subgraph SERVER["BACKEND — NODE / EXPRESS"]
      D["REST API"]
      E["JWT Authentication"]
      F["Request Validation"]
      G["Project / Service / Incident / Deployment Routes"]
      H["Dashboard Aggregation"]
      D --> E --> F --> G
      G --> H
    end

    subgraph DATABASE["DATABASE"]
      I[("MongoDB")]
      J["Mongoose Models"]
      I --- J
    end

    C <-->|"HTTP / JSON"| D
    G --> J
    H --> J
```

### Request lifecycle

```mermaid
sequenceDiagram
    actor User
    participant Frontend
    participant Backend
    participant Auth as JWT Middleware
    participant Database as MongoDB

    User->>Frontend: Perform an operation
    Frontend->>Backend: Send API request
    Backend->>Auth: Verify authentication
    Auth-->>Backend: Authorized request
    Backend->>Database: Read or update records
    Database-->>Backend: Return data
    Backend-->>Frontend: JSON response
    Frontend-->>User: Display updated information
```

## ◈ 05 — Technology stack

\<div align="center">

### FRONTEND

\<img src="[https://skillicons.dev/icons?i=react,vite,html,css,js](https://skillicons.dev/icons?i=react,vite,html,css,js)" alt="Frontend technologies"/>

### BACKEND

\<img src="[https://skillicons.dev/icons?i=nodejs,express](https://skillicons.dev/icons?i=nodejs,express)" alt="Backend technologies"/>

### DATABASE AND DEVELOPMENT

\<img src="[https://skillicons.dev/icons?i=mongodb,git,github,vscode](https://skillicons.dev/icons?i=mongodb,git,github,vscode)" alt="Database and development tools"/>

\<br/>\<br/>

| Category           | Technologies              |
| ------------------ | ------------------------- |
| Frontend           | React, Vite, React Router |
| Styling            | CSS                       |
| Visualization      | Recharts                  |
| Backend            | Node.js, Express.js       |
| Database           | MongoDB, Mongoose         |
| Authentication     | JWT, bcryptjs             |
| Validation         | Zod                       |
| HTTP communication | Axios                     |
| Testing            | Node.js test runner       |

\</div>

## ◈ 06 — Database design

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
      date createdAt
    }

    AUDITLOG {
      ObjectId id
      string action
      string resource
      date createdAt
    }
```

*Conceptual data model. Refer to the actual Mongoose models for exact field definitions and relationships.*

## ◈ 07 — Security and engineering

| Engineering area    | Implementation               |
| ------------------- | ---------------------------- |
| Authentication      | JSON Web Tokens              |
| Password protection | bcryptjs hashing             |
| API protection      | Authentication middleware    |
| Validation          | Zod                          |
| Error management    | Centralized error middleware |
| Security headers    | Helmet                       |
| Cross-origin access | Configured CORS              |
| Rate limiting       | express-rate-limit           |
| Audit tracking      | Selected operation events    |

## ◈ 08 — API reference

Protected endpoints require a JWT bearer token:

`Authorization: Bearer <token>`

| Method              | Endpoint             | Description         |
| ------------------- | -------------------- | ------------------- |
| GET                 | `/api/health`        | Health check        |
| POST                | `/api/auth/register` | Create account      |
| POST                | `/api/auth/login`    | User login          |
| GET                 | `/api/auth/me`       | Current user        |
| GET / POST / DELETE | `/api/projects`      | Project management  |
| GET / POST / PATCH  | `/api/services`      | Service management  |
| GET / POST / PATCH  | `/api/incidents`     | Incident management |
| GET / POST          | `/api/deployments`   | Deployment records  |
| GET                 | `/api/dashboard`     | Dashboard data      |

**Detailed documentation**

- [API Documentation](docs/api-documentation.md)
- [Architecture Documentation](docs/architecture.md)

## ◈ 09 — Installation

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm
- MongoDB or MongoDB Atlas
- Git

### Step 01 — Clone

```bash
git clone https://github.com/kishoreb13/OpsPilot.git
cd OpsPilot
```

### Step 02 — Install dependencies

```bash
npm install
```

### Step 03 — Backend configuration

Create `server/.env`:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/opspilot
JWT_SECRET=your_long_random_secret
```

For MongoDB Atlas, use your own connection string.

Create `client/.env` using `client/.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

Never commit environment files or credentials.

### Step 04 — Start the application

```bash
npm run dev
```

\<div align="center">

| Application | Address                 |
| ----------- | ----------------------- |
| Frontend    | `http://localhost:5173` |
| Backend     | `http://localhost:5000` |

\</div>

On a fresh database, the first registered user receives the admin role. Subsequent users receive the engineer role.

## ◈ 10 — Testing

Run backend unit tests:

```bash
npm run test --workspace server
```

Build the frontend:

```bash
npm run build --workspace client
```

Test API health:

```bash
curl http://localhost:5000/api/health
```

The current automated test suite covers pagination utilities. Additional API integration and frontend tests are planned.

## ◈ 11 — Repository structure

```text
OpsPilot/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles.css
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── utils/
│   ├── test/
│   └── package.json
│
├── docs/
│   ├── api-documentation.md
│   ├── architecture.md
│   ├── code0-activity-log.md
│   └── testing-report.md
│
├── package.json
└── README.md
```

## ◈ 12 — Roadmap

| Feature       | Current state             | Planned improvement             |
| ------------- | ------------------------- | ------------------------------- |
| Dashboard     | Database-backed summaries | Live operational telemetry      |
| Monitoring    | Demo metrics              | Monitoring provider integration |
| Deployments   | Saved deployment records  | CI/CD integration               |
| Rollbacks     | Not implemented           | Rollback orchestration          |
| Authorization | Basic role assignment     | Granular RBAC                   |
| Audit         | Selected events           | Audit review interface          |
| Testing       | Pagination unit tests     | Broader integration coverage    |

**Implementation scope:** Deployment records are currently stored in MongoDB; they do not trigger real infrastructure deployments or CI/CD pipelines. Service metrics are demonstration values, not live cloud telemetry.

## ◈ 13 — Project documentation

- [API Documentation](docs/api-documentation.md)
- [Architecture](docs/architecture.md)
- [Testing Report](docs/testing-report.md)
- [Code0 Activity Log](docs/code0-activity-log.md)

Code0 activities should be documented only after actually using the extension and independently verifying each result.

## ◈ 14 — Developer

\<div align="center">

\<img src="[https://github.com/kishoreb13.png](https://github.com/kishoreb13.png)" width="110" alt="GitHub profile avatar" style="border-radius:50%"/>

### KISHORE B.

**Computer Science & Design | Full-Stack Development**

Building practical software applications and exploring backend engineering, web technologies and scalable application architecture.

\<a href="[https://github.com/kishoreb13](https://github.com/kishoreb13)"> \<img src="[https://img.shields.io/badge/GitHub-kishoreb13-181717?style=for-the-badge&logo=github](https://img.shields.io/badge/GitHub-kishoreb13-181717?style=for-the-badge\&logo=github)"/> \</a>

\<a href="[https://github.com/kishoreb13/OpsPilot](https://github.com/kishoreb13/OpsPilot)"> \<img src="[https://img.shields.io/badge/PROJECT-OpsPilot-087E8B?style=for-the-badge&logo=github](https://img.shields.io/badge/PROJECT-OpsPilot-087E8B?style=for-the-badge\&logo=github)"/> \</a>

\</div>

---

\<div align="center">

### OPSPILOT

**OBSERVE · ORGANIZE · OPERATE**

\<sub>Designed and developed with the MERN stack.\</sub>

\</div>
