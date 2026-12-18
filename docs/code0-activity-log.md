# Code0-assisted development experience and activity record

## Tool and workflow

Code0 was explored as an AI-assisted development tool through its VS Code extension. The intended workflow is to use it to understand unfamiliar code, trace a feature across frontend and backend layers, review implementation risks, propose focused changes and help plan verification.

**Evidence and accuracy note:** An earlier repository-analysis attempt through Code0 reported that the repository was not indexed and could not be analysed. Therefore, this document does not claim that Code0 successfully inspected or modified the repository, nor does it claim that the activities below were completed. The activities are concrete examples for the assessment workflow. Record only the activities actually carried out in Code0 and retain genuine screenshots/output as evidence.

Extension: https://marketplace.visualstudio.com/items?itemName=frigga.code0

## Five specific development activities

### 1. Full-stack architecture exploration
**Goal:** Understand how the React client communicates with the Express API and MongoDB.

Suggested Code0 prompt:
> Analyse the OpsPilot repository structure. Trace the frontend API client, Express application setup, route modules, authentication middleware and Mongoose models. Summarize the request flow and identify the main feature boundaries. Do not modify files.

What to review:
- Root npm workspace configuration.
- Client API service and route/page structure.
- Express route mounting and middleware.
- Mongoose schemas and database connection.

### 2. Authentication and API security review
**Goal:** Review registration, login and protected API behavior.

Suggested Code0 prompt:
> Review the authentication implementation in OpsPilot. Trace registration, password hashing, login, JWT creation and protected-route verification. Identify security gaps and recommend minimal changes without weakening existing behavior.

What to review:
- Password hashing and comparison.
- JWT secret configuration and token expiry.
- Protected route middleware.
- CORS, Helmet and rate limiting.
- Error responses and sensitive data exposure.

### 3. Deployment and project workflow tracing
**Goal:** Follow deployment records from the UI to persistent storage.

Suggested Code0 prompt:
> Trace the deployment creation and listing workflow from the React page through the Axios client and Express deployment routes to the Mongoose Deployment model. Verify project ownership checks and describe what the application does and does not automate.

What to review:
- Deployment form fields and request payload.
- `POST /api/deployments` and `GET /api/deployments`.
- Project ownership verification.
- Deployment model fields and dashboard presentation.

### 4. Validation and error-handling review
**Goal:** Find invalid-input and failure-path issues.

Suggested Code0 prompt:
> Review the project, service, incident and deployment route schemas. Identify missing validation, invalid ObjectId handling, duplicate-key cases and inconsistent error responses. Suggest focused changes and explain their impact before editing.

What to review:
- Zod validation constraints.
- Missing and malformed fields.
- Ownership checks and not-found responses.
- Central error middleware behavior.

### 5. Test planning and documentation quality
**Goal:** Improve reproducibility for another developer or assessor.

Suggested Code0 prompt:
> Review the npm scripts, server tests, README and setup instructions. Propose a practical verification checklist for health, authentication, protected routes and CRUD workflows. Do not mark any test as passed unless there is captured command output.

What to review:
- `npm run test --workspace server`.
- `npm run build --workspace client`.
- API health and auth behavior.
- Environment variable documentation.
- Actual screenshots and test evidence.

## How to record genuine Code0 usage

Complete this table after performing the activity in Code0. Include the exact prompt used and the actual output or evidence.

| Date | Activity | Exact prompt used | Files inspected/changed | Verification and actual outcome |
|---|---|---|---|---|
| [date] | Architecture exploration | [paste prompt] | [actual paths] | [actual result] |
| [date] | Authentication review | [paste prompt] | [actual paths] | [actual result] |
| [date] | Deployment workflow | [paste prompt] | [actual paths] | [actual result] |
| [date] | Validation review | [paste prompt] | [actual paths] | [actual result] |
| [date] | Testing/documentation | [paste prompt] | [actual paths] | [actual result] |

## Reflection

The useful role of an AI coding assistant in this project is to accelerate code navigation, explain cross-layer request flows, identify edge cases and generate a focused verification plan. Its suggestions still need to be checked against the source code and tested locally. Repository indexing/access limitations must be reported rather than presented as successful code analysis.
