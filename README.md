# Playwright + TypeScript Enterprise Automation Framework

A clean, modular end-to-end UI and API contract automation framework built with **Playwright**, **TypeScript**, **Page Object Model (POM)**, network interception, and **GitHub Actions CI/CD** quality gates.

## Key Capabilities
- **Page Object Model (`pages/`):** Strongly typed locators, reusable banking workflow actions, and zero hard-coded waits.
- **Deterministic UI & API Coverage (`tests/ui/`, `tests/api/`):** Cross-browser Chromium & Firefox E2E tests alongside positive and negative (401) REST API contract checks via Playwright route interception.
- **CI/CD Quality Gate (`.github/workflows/playwright-ci.yml`):** Automated parallel execution on every push and pull request with HTML report artifacts and trace-on-retry debugging.

## Quick Start
```bash
npm install
npx playwright install
npm test
```
