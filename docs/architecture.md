# OpsPilot Architecture

## Request flow
React SPA → Axios HTTP client → Express route → authentication middleware → validation → Mongoose model → MongoDB → JSON response → React state.

## Backend layers
- `routes/`: HTTP routing and request orchestration.
- `models/`: MongoDB document schemas and indexes.
- `middleware/`: authentication, role helper, audit helper, centralized errors.
- `utils/`: async wrapper and pagination normalization.

## Trust boundaries
- Passwords are hashed with bcrypt before storage.
- JWTs are verified by protected routes.
- Request bodies are validated at API boundaries.
- MongoDB credentials and JWT secrets remain in environment variables.
- CORS is restricted to configured frontend origin.

## Current scope
This is an assessment prototype. It records deployment metadata and simulated service telemetry; it does not deploy code or monitor actual cloud infrastructure.
