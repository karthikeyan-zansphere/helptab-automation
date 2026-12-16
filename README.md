# HelpTab Unified Automation Framework

Standalone, modular TypeScript + ESM automation framework for **HelpTab** covering:

1. **Admin Panel** (Web – Playwright)
2. **Customer App** (Android – Appium + UiAutomator2 via WebdriverIO)
3. **Technician App** (Android – Appium + UiAutomator2 via WebdriverIO)
4. **Backend API & Cross-Application E2E** (Playwright Test)

## Architecture

- `src/shared/`: Generic, application-independent infrastructure (`BasePage`, `AppiumDriver`, `BaseScreen`, `BaseApiClient`, `Logger` with sensitive-field redaction, `waitUntil`, `data-generator`).
- `src/helptab/`: HelpTab-specific configuration, fixtures, Admin Web POMs, Customer/Technician Android screen objects, API clients/endpoints/Zod schemas, stateful network mocks, business workflows, and pilot test data (`600099` / Kolathur, Chennai / `Fan Repair`).
- `tests/`: Organized by application and test type (`admin/`, `customer/`, `technician/`, `api/`, `e2e/`).

## Setup

1. Copy `.env.example` to `.env` and populate environment values (never commit `.env` or real secrets).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run TypeScript typecheck and test discovery:
   ```bash
   npm run typecheck
   npm run test:list
   ```

## Execution Commands

- `npm run test:api` – Run `helptab-api` project
- `npm run test:admin` – Run `helptab-admin-web` project
- `npm run test:admin:smoke` – Run Admin smoke tests (`@smoke`)
- `npm run test:customer` – Run `helptab-customer-android` project
- `npm run test:technician` – Run `helptab-technician-android` project
- `npm run test:e2e` – Run `helptab-e2e` cross-application tests
- `npm run report` – Open Playwright HTML report
