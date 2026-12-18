# OpsPilot — Screenshots and Demonstration

This guide provides a short, reproducible demonstration sequence for an assessor. Capture screenshots from the actual running deployment; do not use mockups or fabricated evidence.

## Live application

- Application: https://opspilot-omega.vercel.app/
- API health: https://opspilot-api-kkew.onrender.com/api/health

## Suggested 3–5 minute walkthrough

1. **Landing / Login** — Open the application and show the login or registration screen. Do not expose a real password or authentication token.
2. **Dashboard** — Sign in and explain the operational overview, service status summaries, deployment activity and incident information visible in the UI.
3. **Projects** — Create or open a sample project and explain how project records organize operational resources.
4. **Services** — Open the services view and explain the recorded service status and metrics. Clarify that these are application-stored/demo metrics, not telemetry collected from live infrastructure.
5. **Deployments** — Create or view a deployment record. Explain that OpsPilot records deployment metadata; it does not run a cloud deployment or CI/CD pipeline.
6. **Incidents** — Create a sample incident, show its severity and status, and update its lifecycle status if the UI allows.
7. **Sign out** — End the demonstration without leaving an authenticated session open on a shared device.

Use non-sensitive sample values and a test account. Avoid showing personal data, database credentials, environment files, JWTs, or browser developer-tools storage.

## Screenshot checklist

Save genuine screenshots in this folder using the suggested names:

| File | What to capture |
|---|---|
| `docs/screenshots/01-login.png` | Login or registration page |
| `docs/screenshots/02-dashboard.png` | Main dashboard |
| `docs/screenshots/03-projects.png` | Project list or project creation |
| `docs/screenshots/04-services.png` | Service list and status/metrics |
| `docs/screenshots/05-deployments.png` | Deployment records |
| `docs/screenshots/06-incidents.png` | Incident list and status |

After adding the images, the Markdown below can be uncommented or copied into the relevant section.

```md
![OpsPilot dashboard](screenshots/02-dashboard.png)
```

## Recording checklist

- Record the browser window at a readable resolution.
- Use a clean test account and sample data.
- Demonstrate a complete workflow rather than only scrolling through pages.
- Narrate the user action and the corresponding result.
- Mention the current scope accurately: deployment records and simulated service metrics are implemented; live cloud deployment execution and live infrastructure monitoring are not.
- Keep the recording concise (approximately 3–5 minutes).
