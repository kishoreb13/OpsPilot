&#x20;\<div align="center">

\<a href="[https://github.com/kishoreb13/OpsPilot](https://github.com/kishoreb13/OpsPilot)">
&#x20; \<img src="[https://capsule-render.vercel.app/api?type=rounded&height=210&color=0:071A2B,45:123E63,100:168AAD&text=OpsPilot&fontColor=FFFFFF&fontSize=64&fontAlignY=40&desc=CLOUD%20OPERATIONS%20%7C%20DEPLOYMENT%20INTELLIGENCE&descAlignY=65&descSize=15&animation=fadeIn](https://capsule-render.vercel.app/api?type=rounded\&height=210\&color=0:071A2B,45:123E63,100:168AAD\&text=OpsPilot\&fontColor=FFFFFF\&fontSize=64\&fontAlignY=40\&desc=CLOUD%20OPERATIONS%20%7C%20DEPLOYMENT%20INTELLIGENCE\&descAlignY=65\&descSize=15\&animation=fadeIn)" width="100%" alt="OpsPilot banner"/>
\</a>

\<br/>

\<img src="[https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=500&size=17&duration=2800&pause=900&color=38BDF8&center=true&vCenter=true&width=750&lines=One+workspace.+Complete+operational+visibility.;Manage+Projects+%7C+Services+%7C+Incidents+%7C+Deployments;Built+with+the+MERN+Stack](https://readme-typing-svg.demolab.com?font=JetBrains+Mono\&weight=500\&size=17\&duration=2800\&pause=900\&color=38BDF8\&center=true\&vCenter=true\&width=750\&lines=One+workspace.+Complete+operational+visibility.;Manage+Projects+%7C+Services+%7C+Incidents+%7C+Deployments;Built+with+the+MERN+Stack)." alt="Animated tagline"/>

\<br/>\<br/>

\<a href="[https://github.com/kishoreb13/OpsPilot](https://github.com/kishoreb13/OpsPilot)">\<img src="[https://img.shields.io/badge/PROJECT-OpsPilot-0B1F33?style=for-the-badge&logo=github&logoColor=white](https://img.shields.io/badge/PROJECT-OpsPilot-0B1F33?style=for-the-badge\&logo=github\&logoColor=white)"/>\</a>
\<img src="[https://img.shields.io/badge/STACK-MERN-087E8B?style=for-the-badge](https://img.shields.io/badge/STACK-MERN-087E8B?style=for-the-badge)"/>
\<img src="[https://img.shields.io/badge/STATUS-Development-2563EB?style=for-the-badge](https://img.shields.io/badge/STATUS-Development-2563EB?style=for-the-badge)"/>

**A centralized operations workspace for managing application projects, services, incidents and deployment records.**

[Explore Repository](https://github.com/kishoreb13/OpsPilot) · [Report an Issue](https://github.com/kishoreb13/OpsPilot/issues)

\</div>

---

## ◈ 01 — The vision

Modern software teams work across multiple systems to manage applications, services, incidents and releases.

**OpsPilot** brings these essential operational workflows into one centralized web application.

Built using the MERN stack, it demonstrates full-stack engineering concepts including REST API development, JWT authentication, MongoDB persistence, data visualization and modular application architecture.

### What OpsPilot brings together

| Operational area | Capability                                  |
| ---------------- | ------------------------------------------- |
| Dashboard        | Operational summaries and deployment trends |
| Projects         | Organize and manage application projects    |
| Services         | Register and track application services     |
| Incidents        | Record and manage operational incidents     |
| Deployments      | Maintain deployment history and records     |

## ◈ 02 — Platform capabilities

### ◉ Operational intelligence dashboard

- Centralized dashboard summaries.
- Service status overview.
- Recent deployment activity.
- Seven-day deployment trend based on saved records.

### ◉ Project management

- Create and manage projects.
- Maintain project descriptions.
- Organize application resources.

### ◉ Service registry

- Register services against projects.
- Maintain environment and status information.
- Store manually entered demonstration metrics.

### ◉ Incident management

- Create and review incidents.
- Record severity and status.
- Update incident status through the API.

### ◉ Deployment management

- Create deployment records.
- Associate records with projects.
- Review deployment history.

### ◉ Authentication and security

- JWT-based authentication.
- Password hashing with bcrypt.
- Protected API endpoints.
- Request validation and centralized error handling.

## ◈ 03 — System architecture

OpsPilot uses a layered architecture separating the frontend, backend API and database.

```mermaid
flowchart TB
    USER([User])

    subgraph FRONTEND["PRESENTATION LAYER"]
        REACT["React Application"]
        ROUTER["Routing and UI Components"]
        API_CLIENT["Axios API Client"]
        REACT --> ROUTER --> API_CLIENT
    end

    subgraph BACKEND["APPLICATION LAYER"]
        EXPRESS["Express REST API"]
        JWT["JWT Authentication"]
        VALIDATION["Request Validation"]
        SERVICES["Application Routes"]
        DASHBOARD["Dashboard Aggregation"]
        EXPRESS --> JWT --> VALIDATION --> SERVICES
        SERVICES --> DASHBOARD
    end

    subgraph DATABASE["DATA LAYER"]
        MONGO[("MongoDB Atlas / MongoDB")]
        MODELS["Mongoose Models"]
        MONGO --- MODELS
    end

    USER --> REACT
    API_CLIENT <-->|"HTTP / JSON"| EXPRESS
    SERVICES --> MODELS
    DASHBOARD --> MODELS
```

### Request lifecycle

```mermaid
sequenceDiagram
    actor User
    participant UI as React Frontend
    participant API as Express API
    participant Auth as JWT Middleware
    participant DB as MongoDB

    User->>UI: Submit request
    UI->>API: Send REST request
    API->>Auth: Verify access token
    Auth-->>API: Authentication result
    API->>DB: Read or write data
    DB-->>API: Return document
    API-->>UI: JSON response
    UI-->>User: Update interface
```

## ◈ 04 — Technology ecosystem

\<div align="center">

| Frontend     | Backend    | Database        | Security         |
| ------------ | ---------- | --------------- | ---------------- |
| React        | Node.js    | MongoDB         | JWT              |
| Vite         | Express    | Mongoose        | bcrypt           |
| React Router | REST APIs  | Atlas support   | Protected routes |
| Recharts     | JavaScript | Document models | Validation       |

\</div>

\<p align="center">
\<img src="[https://skillicons.dev/icons?i=react,vite,nodejs,express,mongodb,js,html,css,git,github](https://skillicons.dev/icons?i=react,vite,nodejs,express,mongodb,js,html,css,git,github)" alt="Technology stack icons"/>
\</p>

## ◈ 05 — Database design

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
      ObjectId owner
    }

    SERVICE {
      ObjectId id
      string name
      string environment
      string status
      ObjectId project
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
      ObjectId project
    }

    AUDITLOG {
      ObjectId id
      string action
      string resource
      date createdAt
    }
```

*Conceptual entity relationship diagram. Refer to the Mongoose model files for exact schema definitions.*

## ◈ 06 — API architecture

All protected endpoints require a valid JWT bearer token.

`Authorization: Bearer <token>`

| Method              | Endpoint             | Purpose             |
| ------------------- | -------------------- | ------------------- |
| GET                 | `/api/health`        | API health check    |
| POST                | `/api/auth/register` | Register user       |
| POST                | `/api/auth/login`    | Authenticate user   |
| GET                 | `/api/auth/me`       | Current user        |
| GET / POST / DELETE | `/api/projects`      | Project operations  |
| GET / POST / PATCH  | `/api/services`      | Service operations  |
| GET / POST / PATCH  | `/api/incidents`     | Incident operations |
| GET / POST          | `/api/deployments`   | Deployment records  |
| GET                 | `/api/dashboard`     | Dashboard summaries |

Detailed documentation:

- [`API Documentation`](docs/api-documentation.md)
- [`Architecture Documentation`](docs/architecture.md)

## ◈ 07 — Local development

### Requirements

- Node.js 20.19+ or 22.12+
- npm
- MongoDB or MongoDB Atlas
- Git

### Clone the repository

```bash
git clone https://github.com/kishoreb13/OpsPilot.git
cd OpsPilot
```

### Install dependencies

```bash
npm install
```

### Configure the backend

Create `server/.env`:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/opspilot
JWT_SECRET=replace_with_a_long_random_secret
```

For MongoDB Atlas, use your own Atlas connection string.

Create `client/.env` using `client/.env.example` as a reference:

```env
VITE_API_URL=http://localhost:5000/api
```

**Security:** Never upload `.env` files, database passwords or JWT secrets to GitHub.

### Start the application

```bash
npm run dev
```

| Application | Local URL                                      |
| ----------- | ---------------------------------------------- |
| Frontend    | [http://localhost:5173](http://localhost:5173) |
| Backend API | [http://localhost:5000](http://localhost:5000) |

On a fresh database, the first registered account receives the admin role; subsequent accounts receive the engineer role.

## ◈ 08 — Testing and verification

Run backend unit tests:

```bash
npm run test --workspace server
```

Build the frontend:

```bash
npm run build --workspace client
```

Check API health:

```bash
curl http://localhost:5000/api/health
```

The current automated unit tests cover pagination utilities. Broader API integration and frontend test coverage are future improvements.

## ◈ 09 — Project structure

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
├── package-lock.json
└── README.md
```

## ◈ 10 — Product showcase

Add real screenshots from your running application in `docs/screenshots/`.

Suggested screenshots:

| Screenshot        | What it demonstrates     |
| ----------------- | ------------------------ |
| `dashboard.png`   | Main dashboard           |
| `projects.png`    | Project management       |
| `services.png`    | Service registry         |
| `incidents.png`   | Incident management      |
| `deployments.png` | Deployment records       |
| `login.png`       | Authentication interface |

After adding the files, display them here:

```md
![OpsPilot Dashboard](docs/screenshots/dashboard.png)
```

## ◈ 11 — Engineering roadmap

| Area          | Current scope                 | Future enhancement                 |
| ------------- | ----------------------------- | ---------------------------------- |
| Dashboard     | Database-backed summaries     | Live operational telemetry         |
| Monitoring    | Manually entered demo metrics | Monitoring provider integration    |
| Deployments   | Saved deployment records      | CI/CD pipeline integration         |
| Rollbacks     | Not implemented               | Rollback orchestration             |
| Authorization | Basic admin/engineer roles    | Granular RBAC                      |
| Audit         | Selected operation events     | Full audit review interface        |
| Testing       | Pagination unit tests         | API and frontend integration tests |

> **Implementation transparency:** OpsPilot currently records deployment events; it does not execute real infrastructure deployments or CI/CD pipelines. Service metrics are demonstration values, not live monitoring data.

## ◈ 12 — Development workflow

This repository includes documentation for recording development activities and test outcomes.

- [`Code0 Activity Log`](docs/code0-activity-log.md)
- [`Testing Report`](docs/testing-report.md)

Only record Code0 activities after actually performing them with the extension and independently verifying the results.

## ◈ 13 — About the developer

\<div align="center">

### Kishore B.

**Computer Science & Design | Full-Stack Development**

Interested in building practical software products, backend systems and modern web applications.

\<a href="[https://github.com/kishoreb13](https://github.com/kishoreb13)"> \<img src="[https://img.shields.io/badge/GitHub-kishoreb13-181717?style=for-the-badge&logo=github](https://img.shields.io/badge/GitHub-kishoreb13-181717?style=for-the-badge\&logo=github)"/> \</a>

\<a href="[https://github.com/kishoreb13/OpsPilot](https://github.com/kishoreb13/OpsPilot)"> \<img src="[https://img.shields.io/badge/Explore-OpsPilot-0EA5E9?style=for-the-badge&logo=github](https://img.shields.io/badge/Explore-OpsPilot-0EA5E9?style=for-the-badge\&logo=github)"/> \</a>

\</div>

---

\<div align="center">

**OPS PILOT**

*Observe. Organize. Operate.*

\<sub>Designed and developed using the MERN stack.\</sub>

\</div>
