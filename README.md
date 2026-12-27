# Playwright + TypeScript Enterprise Automation Framework

A clean, modular end-to-end UI and API contract automation framework built with **Playwright**, **TypeScript**, **Page Object Model (POM)**, and **GitHub Actions CI/CD** quality gates.

## Key Capabilities

- **Swag Labs Live UI E2E Suite (`tests/ui/saucedemo-e2e.spec.ts`)**: Real-time end-to-end tests against [https://www.saucedemo.com](https://www.saucedemo.com) using the Page Object Model:
  - `pages/LoginPage.ts` — Handles login navigation, authentication, and locked-out user error verification.
  - `pages/InventoryPage.ts` — Handles inventory validation, adding the Sauce Labs Backpack to the cart, and opening the cart.
- **JSONPlaceholder Live REST API Contract Suite (`tests/api/jsonplaceholder-api.spec.ts`)**: Real-time API contract checks against [https://jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com) using Playwright's `request` fixture (`GET /users/1`, `POST /posts`, and negative `404` validation for `GET /posts/99999`).
- **Existing Banking & Contract Coverage**: Retains `pages/BankingTransferPage.ts`, `tests/ui/banking-transfer.spec.ts`, and `tests/api/account-contract.spec.ts`.
- **GitHub Actions CI/CD Quality Gate (`.github/workflows/playwright-ci.yml`)**: Automated **Playwright CI Quality Gate** workflow triggered on pushes and pull requests to `main` (and manual `workflow_dispatch`), running Chromium & Firefox installs, full UI & API test execution, and uploading the Playwright HTML report artifact.

## Quick Start

```bash
npm install
npx playwright install
npx playwright test
```
