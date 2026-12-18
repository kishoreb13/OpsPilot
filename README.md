# 🚀 OpsPilot

### Cloud Operations & Deployment Intelligence Platform

🌐 **Live Application:** [Launch OpsPilot](https://opspilot-omega.vercel.app/)

💻 **GitHub Repository:** [OpsPilot](https://github.com/kishoreb13/OpsPilot)
<h1 align="center">OPSPILOT</h1>

<h3 align="center">CLOUD OPERATIONS & DEPLOYMENT INTELLIGENCE PLATFORM</h3>

<p align="center">
  <code>OBSERVE</code> &nbsp;·&nbsp;
  <code>ORGANIZE</code> &nbsp;·&nbsp;
  <code>OPERATE</code>
</p>

<p align="center">
  A centralized operations workspace for managing projects, application services,
  deployment records, incidents, and operational visibility.
</p>

---


## 01. Executive Overview

**OpsPilot** is a full-stack Cloud Operations and Deployment Intelligence Platform built using the MERN stack. It provides a centralized environment where development teams can organize software projects, manage application services, maintain deployment records, track operational incidents, and review system activity through an integrated dashboard.

The platform brings together essential operational workflows into a unified interface, reducing the need to manage project information and operational records across disconnected tools.

Designed around a modular client-server architecture, OpsPilot combines a React-based interface, an Express REST API, MongoDB persistence, and token-based authentication.

### Product Vision

To provide development teams with a structured operational workspace that improves visibility, simplifies operational management, and creates a foundation for more intelligent cloud operations.

### Engineering Objectives

- Centralize project and application service management.
- Establish a structured deployment record management workflow.
- Improve incident visibility and lifecycle tracking.
- Present operational information through dashboard analytics.
- Implement secure authentication and protected API access.
- Maintain selected operational activities through audit logging.
- Build a modular, maintainable and extensible full-stack architecture.

---

## 02. Platform Capabilities

OpsPilot is organized into interconnected operational modules.

| Module                | Engineering Capability                              |
| --------------------- | --------------------------------------------------- |
| Operations Dashboard  | Aggregated operational metrics and visual summaries |
| Project Management    | Project creation and lifecycle organization         |
| Service Management    | Application service registration and metric updates |
| Deployment Management | Deployment record creation and history tracking     |
| Incident Management   | Incident creation, severity and status management   |
| Authentication        | User registration, login and JWT authorization      |
| Audit Logging         | Recording of selected operational activities        |

### Operations Dashboard

Provides a centralized view of application operations.

- Aggregated project and service information.
- Service health indicators.
- Deployment activity summaries.
- Incident status information.
- Deployment activity visualization using charts.
- Recent operational records.

### Project Management

Provides the foundation for organizing software projects.

- Create and retrieve project records.
- Associate operational resources with projects.
- Maintain project-related information.
- Delete projects through protected API operations.

### Service Management

Provides a structured way to maintain application service information.

- Register application services.
- Retrieve registered service information.
- Update demonstration service metrics.
- Display service health indicators.

### Deployment Management

Maintains deployment activity records associated with projects and services.

- Create deployment records.
- Store deployment information in MongoDB.
- Retrieve deployment history.
- Display recent deployment activity through the dashboard.

### Incident Management

Provides an operational incident tracking workflow.

- Create incident records.
- Track incident severity.
- Update incident lifecycle status.
- Retrieve incident information.

---

## 03. Technology Architecture

OpsPilot follows a modular three-layer application architecture.

| Layer         | Technology                 | Responsibility                            |
| ------------- | -------------------------- | ----------------------------------------- |
| Presentation  | React 18, Vite             | User interface and application navigation |
| Communication | Axios, REST APIs           | Frontend-backend communication            |
| Application   | Node.js, Express.js        | API processing and business logic         |
| Persistence   | MongoDB, Mongoose          | Data storage and document management      |
| Security      | JWT, bcryptjs, Helmet      | Authentication and application security   |
| Validation    | Zod                        | Request data validation                   |
| Visualization | Recharts                   | Dashboard charts and analytics            |
| UI Utilities  | React Router, Lucide React | Navigation and interface components       |

### High-Level System Architecture

```mermaid
flowchart TB
    USER["User / Operations Team"]

    subgraph FRONTEND["PRESENTATION LAYER"]
        UI["React Application"]
        ROUTER["React Router"]
        AUTH["Authentication Context"]
        AXIOS["Axios API Client"]
    end

    subgraph BACKEND["APPLICATION LAYER"]
        API["Express REST API"]
        JWT["JWT Authentication"]
        VALIDATION["Request Validation"]
        MODULES["Application Routes & Logic"]
        DASHBOARD["Dashboard Aggregation"]
        AUDIT["Audit Logging"]
    end

    subgraph DATA["DATA LAYER"]
        MONGOOSE["Mongoose ODM"]
        DB[("MongoDB")]
    end

    USER --> UI
    UI --> ROUTER
    ROUTER --> AUTH
    AUTH --> AXIOS
    AXIOS --> API
    API --> JWT
    API --> VALIDATION
    JWT --> MODULES
    VALIDATION --> MODULES
    MODULES --> DASHBOARD
    MODULES --> AUDIT
    MODULES --> MONGOOSE
    DASHBOARD --> MONGOOSE
    AUDIT --> MONGOOSE
    MONGOOSE --> DB
```

### Request Lifecycle

1. A user initiates an operation through the React interface.
2. The frontend prepares the request using the Axios API client.
3. Authentication information is attached to protected requests.
4. Express receives the request and applies the configured middleware.
5. Authentication and request validation are performed where required.
6. Application logic processes the operation.
7. Mongoose communicates with MongoDB.
8. The API returns a structured response to the frontend.
9. React updates the corresponding interface.

---

## 04. Core Application Workflows

### Deployment Record Lifecycle

Deployment management demonstrates the integration of the frontend, backend, authentication layer and database.

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant React as React Frontend
    participant Axios as Axios Client
    participant Express as Express API
    participant Mongo as MongoDB

    User->>React: Enter deployment details
    React->>Axios: Submit deployment request
    Axios->>Express: POST /api/deployments
    Express->>Express: Authenticate request
    Express->>Express: Validate request
    Express->>Mongo: Create deployment record
    Mongo-->>Express: Return saved record
    Express-->>Axios: API response
    Axios-->>React: Deployment data
    React-->>User: Display deployment information
```

**Implementation scope:** The current deployment module manages and stores deployment records. It does not execute deployments against cloud infrastructure or run external CI/CD pipelines.

### Incident Management Lifecycle

```mermaid
flowchart TD
    A["Incident Identified"] --> B["Create Incident Record"]
    B --> C["Assign Severity"]
    C --> D["Track Incident Status"]
    D --> E["Update Incident"]
    E --> F["Review Operational Information"]
```

---

## 05. Authentication & Application Security

Security is incorporated into the application through multiple mechanisms.

| Mechanism                  | Implementation             |
| -------------------------- | -------------------------- |
| Authentication             | JSON Web Tokens            |
| Password Protection        | bcryptjs password hashing  |
| API Authorization          | Protected route middleware |
| Request Validation         | Zod                        |
| HTTP Security              | Helmet                     |
| Cross-Origin Configuration | CORS                       |
| Request Protection         | Express rate limiting      |
| Error Management           | Centralized error handling |
| Activity Tracking          | Selected audit log events  |

### Authentication Flow

```mermaid
flowchart TD
    A["User Login"] --> B["React Sends Credentials"]
    B --> C["Express Authentication API"]
    C --> D["Verify Password Hash"]
    D --> E{"Credentials Valid?"}
    E -->|No| F["Return Authentication Error"]
    E -->|Yes| G["Generate JWT"]
    G --> H["Return Authentication Response"]
    H --> I["Frontend Stores Token"]
    I --> J["Protected API Request"]
    J --> K["JWT Middleware"]
    K --> L["Authorized Application Access"]
```

The application assigns the admin role to the first registered account in a fresh database and engineer to subsequent registrations. Actual authorization permissions depend on the configured backend middleware.

---

## 06. Database Architecture

MongoDB is used as the primary persistence layer, with Mongoose providing schema-based document modeling.

### Core Collections

| Collection | Data Responsibility                     |
| ---------- | --------------------------------------- |
| User       | User accounts, credentials and roles    |
| Project    | Software project information            |
| Service    | Application service records and metrics |
| Deployment | Deployment activity records             |
| Incident   | Operational incident information        |
| AuditLog   | Selected application activity records   |

The application uses document references where applicable to associate related operational records.

---

## 07. REST API Reference

**Base URL**

```text
http://localhost:5000/api
```

### Authentication

| Method | Endpoint         | Description                 |
| ------ | ---------------- | --------------------------- |
| POST   | `/auth/register` | Register a user             |
| POST   | `/auth/login`    | Authenticate a user         |
| GET    | `/auth/me`       | Retrieve authenticated user |

### Projects

| Method | Endpoint        | Description       |
| ------ | --------------- | ----------------- |
| GET    | `/projects`     | Retrieve projects |
| POST   | `/projects`     | Create a project  |
| DELETE | `/projects/:id` | Delete a project  |

### Services

| Method | Endpoint                | Description            |
| ------ | ----------------------- | ---------------------- |
| GET    | `/services`             | Retrieve services      |
| POST   | `/services`             | Create a service       |
| PATCH  | `/services/:id/metrics` | Update service metrics |

### Incidents

| Method | Endpoint                | Description            |
| ------ | ----------------------- | ---------------------- |
| GET    | `/incidents`            | Retrieve incidents     |
| POST   | `/incidents`            | Create an incident     |
| PATCH  | `/incidents/:id/status` | Update incident status |

### Deployments

| Method | Endpoint       | Description                 |
| ------ | -------------- | --------------------------- |
| GET    | `/deployments` | Retrieve deployment records |
| POST   | `/deployments` | Create a deployment record  |

### Dashboard & Health

| Method | Endpoint     | Description                    |
| ------ | ------------ | ------------------------------ |
| GET    | `/dashboard` | Retrieve dashboard information |
| GET    | `/health`    | Check backend API health       |

Protected API requests use Bearer token authentication:

```http
Authorization: Bearer <JWT_TOKEN>
```

---

## 08. Repository Structure

```text
OpsPilot/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   └── ...
│   ├── public/
│   └── package.json
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── ...
│   └── package.json
│
├── docs/
│   ├── architecture.md
│   ├── api-documentation.md
│   ├── code0-activity-log.md
│   └── testing-report.md
│
├── Code0-Evidence/
│   ├── 01-project-analysis.png
│   ├── 02-deployment-analysis.png
│   ├── 03-code-review.png
│   ├── 04-code-improvement.png
│   └── 05-verification.png
│
├── package.json
├── package-lock.json
└── README.md
```

---

## 09. Local Development Setup

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm
- MongoDB Atlas or local MongoDB
- Git
- Visual Studio Code

### Clone the Repository

```bash
git clone https://github.com/kishoreb13/OpsPilot.git
cd OpsPilot
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file inside the `server` directory using the provided environment example as a reference.

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
```

Configure the frontend API URL according to the existing frontend environment configuration.

**Security note:** Never commit `.env` files, database credentials or private API keys to GitHub.

### Start the Application

From the root directory:

```bash
npm run dev
```

### Access the Application

| Component       | Local Address                                                        |
| --------------- | -------------------------------------------------------------------- |
| Frontend        | [http://localhost:5173](http://localhost:5173)                       |
| Backend         | [http://localhost:5000](http://localhost:5000)                       |
| Health Endpoint | [http://localhost:5000/api/health](http://localhost:5000/api/health) |

---

## 10. Build & Test Commands

```bash
# Install dependencies
npm install

# Start development environment
npm run dev

# Build frontend
npm run build --workspace client

# Run backend tests
npm run test --workspace server
```

Test results should be documented using the actual output of executed commands.

Detailed results: [`docs/testing-report.md`](docs/testing-report.md)

---

## 11. Code0-Assisted Engineering Workflow

Code0 was used through the VS Code extension as an AI-assisted development tool during the development assessment.

The workflow focused on understanding the existing system, tracing implementation paths, identifying improvement opportunities and validating an approved change.

### Development Activities

| No. | Activity                  | Objective                                                          |
| --- | ------------------------- | ------------------------------------------------------------------ |
| 01  | Architecture Analysis     | Understand frontend, backend, database and authentication          |
| 02  | Deployment Flow Analysis  | Trace deployment data from React to MongoDB                        |
| 03  | Code Quality Review       | Identify potential security, validation and maintainability issues |
| 04  | Approved Code Improvement | Implement a selected low-risk improvement                          |
| 05  | Independent Verification  | Check the changes using relevant tests and build commands          |

### Engineering Approach

**Understand → Analyse → Review → Improve → Verify**

Code0-assisted analysis was treated as development assistance, while source changes and verification were reviewed against the actual project.

Detailed activity documentation: [`docs/code0-activity-log.md`](docs/code0-activity-log.md)

---


## 12. Code0 Assessment Evidence

<details>
<summary><strong>01 — Project Architecture Analysis</strong></summary>

![Project Architecture Analysis](Code0-Evidence/01-project-analysis.png)

</details>

<details>
<summary><strong>02 — Deployment Management Analysis</strong></summary>

![Deployment Management Analysis](Code0-Evidence/02-deployment-analysis.png)

</details>

<details>
<summary><strong>03 — Code Quality and Security Review</strong></summary>

![Code Review](Code0-Evidence/03-code-review.png)

</details>

<details>
<summary><strong>04 — Approved Code Improvement</strong></summary>

![Code Improvement](Code0-Evidence/04-code-improvement.png)

</details>

<details>
<summary><strong>05 — Testing and Verification</strong></summary>

![Testing and Verification](Code0-Evidence/05-verification.png)

</details>


## 13. Current Scope & Engineering Limitations

OpsPilot is an operational management platform and a foundation for further cloud operations integration.

The current implementation has the following boundaries:

- Service metrics are demonstration values and are not collected from live infrastructure.
- Deployment records are stored in MongoDB; actual deployment execution is not implemented.
- External CI/CD pipeline integrations are not currently connected.
- Automated infrastructure provisioning and rollback are outside the current implementation.
- Audit logging records selected application events rather than providing a complete compliance audit system.
- Automated test coverage can be expanded across the frontend and API workflows.

These boundaries distinguish implemented functionality from future integration opportunities.

---

## 14. Future Roadmap

| Area                    | Planned Enhancement                                |
| ----------------------- | -------------------------------------------------- |
| Cloud Monitoring        | Integrate live cloud infrastructure metrics        |
| CI/CD                   | Connect external deployment pipelines              |
| Deployment Intelligence | Add deployment execution and outcome tracking      |
| Incident Operations     | Introduce real-time incident notifications         |
| Automation              | Explore automated rollback workflows               |
| Access Management       | Expand role-based permissions and team isolation   |
| Observability           | Add structured logging and monitoring integrations |
| Quality Engineering     | Expand automated frontend and API testing          |

---



## Submission Documentation

The following documents provide the assessment hand-off and operating instructions:

- [Project overview, features and architecture](docs/architecture.md)
- [Installation and execution guide](docs/INSTALLATION.md)
- [API endpoint notes and request examples](docs/api-documentation.md)
- [Testing report, verification commands and known limitations](docs/testing-report.md)
- [Code0-assisted development activity guide (five activities)](docs/code0-activity-log.md)
- [Screenshots and short demo walkthrough](docs/DEMO.md)

### Screenshots and demonstration

Screenshots are intentionally not fabricated. Capture the running application using the walkthrough in [docs/DEMO.md](docs/DEMO.md), then add the images under `docs/screenshots/` and update the links there. The live application is available at [opspilot-omega.vercel.app](https://opspilot-omega.vercel.app/).


## 15. Project Information

| Attribute            | Details                    |
| -------------------- | -------------------------- |
| Project              | OpsPilot                   |
| Category             | Full-Stack Web Application |
| Architecture         | Client-Server / REST API   |
| Frontend             | React                      |
| Backend              | Node.js and Express.js     |
| Database             | MongoDB                    |
| Development Approach | Modular MERN Architecture  |
| Repository           | GitHub                     |

### Source Code

**GitHub Repository**

[https://github.com/kishoreb13/OpsPilot](https://github.com/kishoreb13/OpsPilot)

---

\<p align="center">   \<strong>OPSPILOT\</strong> \</p>

\<p align="center">   CLOUD OPERATIONS & DEPLOYMENT INTELLIGENCE PLATFORM \</p>

\<p align="center">
&#x20; \<em>Built to organize operations. Designed to improve visibility. Ready to evolve.\</em>
\</p>
