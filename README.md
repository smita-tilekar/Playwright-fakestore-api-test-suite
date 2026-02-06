# Playwright API Automation - Fake Store API

API test automation suite using Playwright against the Fake Store API.

## Tech stack
- Playwright Test
- TypeScript
- Node.js

## Project structure
- `api/` API client classes
- `tests/` test specs
- `fixtures/` test data
- `utils/` helpers and environment access

## Setup
1. Install dependencies:
   - `npm install`
2. (Optional) Create `.env` from `.env.example` and override `BASE_URL` if needed.

## Run tests
- `npm test`
- `npm run test:ui`
- `npm run test:report`

## Reporting
HTML report is generated in `playwright-report/`.

## Notes
Fake Store API is a demo service. Some invalid payloads still return `201`.
