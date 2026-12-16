# Code0 development activity log

The assessment requires 3–5 real development activities using the Code0 VS Code extension. Use Code0 in VS Code, review the proposed changes, run the relevant checks, and fill in the actual results below. These are suggested tasks, not claims that the activities have already been performed.

Extension: https://marketplace.visualstudio.com/items?itemName=frigga.code0

## Suggested activities

### Activity 1 — Review API validation and error handling
Suggested Code0 prompt:

> Review the Express API routes for validation and error-handling gaps. Do not change behavior without explaining the reason. Identify risky inputs and propose focused fixes.

Independent verification:
- Inspect every changed route.
- Try valid and invalid request bodies.
- Confirm validation errors return an appropriate 4xx response.

### Activity 2 — Review React form behavior
Suggested Code0 prompt:

> Review the Projects, Services, Incidents, and Deployments forms for missing loading states, stale errors, and invalid submissions. Suggest small fixes that preserve the current UI and API contract.

Independent verification:
- Submit valid records.
- Submit missing/invalid fields.
- Refresh each list and confirm persisted records are displayed.

### Activity 3 — Improve dashboard correctness
Suggested Code0 prompt:

> Review the dashboard metrics and charts. Trace each displayed value to its API/database source and identify any sample or misleading metrics. Keep sample data clearly labelled or replace it with persisted data where appropriate.

Independent verification:
- Create deployment records on different days if possible.
- Compare dashboard counts/chart with records in the Deployments page and database.

### Activity 4 — Add automated tests
Suggested Code0 prompt:

> Review the existing Node.js test setup and add focused unit tests for pagination edge cases, including invalid page values, negative limits, and maximum limit clamping. Do not add unnecessary dependencies.

Independent verification:
- Run `npm run test --workspace server`.
- Confirm all tests pass and inspect the assertions.

### Activity 5 — Review setup and security documentation
Suggested Code0 prompt:

> Review the README and environment examples for setup clarity and accidental secret exposure. Do not include real credentials. Suggest concise improvements and list any production limitations.

Independent verification:
- Follow the setup steps from a clean clone or a separate folder.
- Confirm no real `.env` or credential values are committed.

## Record only completed activities

| Date | Activity | Actual Code0 prompt | Files changed | Independent verification performed | Outcome |
|---|---|---|---|---|---|
| [fill in] | [fill in] | [paste actual prompt] | [list files] | [commands/manual checks] | [actual result] |
| [fill in] | [fill in] | [paste actual prompt] | [list files] | [commands/manual checks] | [actual result] |
| [fill in] | [fill in] | [paste actual prompt] | [list files] | [commands/manual checks] | [actual result] |
| [optional] | [fill in] | [paste actual prompt] | [list files] | [commands/manual checks] | [actual result] |
| [optional] | [fill in] | [paste actual prompt] | [list files] | [commands/manual checks] | [actual result] |
