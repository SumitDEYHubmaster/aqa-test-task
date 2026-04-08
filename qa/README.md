# Vikunja QA Project

TypeScript + Playwright framework for the Vikunja test task. The suite focuses on high-signal coverage with a combined UI/API approach so setup stays fast while still validating important user-facing flows.

## Stack

- Playwright `1.59.1`
- TypeScript `6.0.2`
- Browser project: Chromium

## Scope Checklist

- [x] User registration via UI
- [x] User login via UI
- [x] Task CRUD covered with combined UI/API checks
- [x] Environment-driven base URL and API URL
- [x] Reusable page objects, fixtures, API client, and test data helpers
- [x] HTML + JUnit reporting

## Why I Chose Tasks For CRUD

Tasks are the most natural place to demonstrate combined UI/API automation in Vikunja:

- the UI exposes a clear add/edit experience,
- the API is strong for setup and assertions,
- the flow stays realistic without requiring brittle multi-step setup for teams or project sharing.

## What The Tests Cover

### Authentication

- `tests/auth/auth.spec.ts`
- Registers a brand-new user through the UI and verifies the user lands in the authenticated app shell.
- Creates a user through the API, then validates login through the UI.

### Task CRUD

- `tests/tasks/task-crud.spec.ts`
- `Read`: seed a task through the API and verify it is visible in the project UI.
- `Create`: create a task in the UI and verify it via the API.
- `Update`: rename the task in the UI and verify the persisted title via the API.
- `Delete`: delete the task via the API and verify it disappears from the UI.

## Project Structure

```text
qa/
├─ src/
│  ├─ api/                 # Vikunja API client used for setup/assertions
│  ├─ config/              # Environment configuration
│  ├─ fixtures/            # Shared Playwright fixtures
│  ├─ pages/               # UI page objects
│  ├─ types/               # Lightweight domain types
│  └─ utils/               # Auth seeding, case conversion, test data factories
├─ tests/
│  ├─ auth/                # Registration and login coverage
│  └─ tasks/               # Task CRUD scenario
├─ playwright.config.ts
└─ tsconfig.json
```

## Design Choices

- UI + API blend: API is used for deterministic setup and assertions, while UI is used where user behavior matters most.
- Unique data per test: every run creates its own users, project names, and task names to keep tests isolated.
- Small page objects: page classes only wrap meaningful actions and assertions, keeping specs readable.
- Lightweight API normalization: response/request payloads are normalized between snake_case and camelCase for cleaner TypeScript usage.
- Failure diagnostics: Playwright keeps trace, screenshot, and video artifacts on failure.

## Prerequisites

1. Start the application from the repository root:

   ```bash
   cd application
   docker compose up -d
   ```

2. Install QA dependencies:

   ```bash
   cd ../qa
   npm install
   npx playwright install chromium
   ```

## Configuration

Environment variables are optional.

- `BASE_URL`: defaults to `http://127.0.0.1:8080`
- `API_URL`: defaults to `http://127.0.0.1:8080/api/v1`

Example values are provided in [`qa/.env.example`](./.env.example).

## Run Commands

```bash
npm run typecheck
npm test
```

Useful variants:

- `npm run test:headed`
- `npm run test:ui`
- `npm run test:auth`
- `npm run test:crud`
- `npm run report`

## Notes

- The suite assumes the Vikunja app is already running on port `8080`.
- The tests do not depend on pre-created users or static seed data.
- I intentionally did not modify anything inside `application/`.
