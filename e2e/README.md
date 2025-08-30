# E2E Testing with Playwright

This directory contains end-to-end tests using Playwright.

## Setup

Playwright is configured to test across 3 projects:

- **Chrome Desktop** (`chromium-desktop`) - 1280x720 viewport
- **WebKit Desktop** (`webkit-desktop`) - 1280x720 viewport
- **WebKit Mobile iOS** (`webkit-mobile-ios`) - iPhone 13 device simulation

## Configuration

- **Test directory**: `e2e/`
- **Config file**: `playwright.config.ts` (in project root)
- **Dev server**: Automatically starts/stops for tests
- **Base URL**: `http://127.0.0.1:3000`
- **Reporter**: HTML reporter (opens automatically after tests)

## Available Scripts

```bash
# Run all tests
npm run e2e

# Run tests with UI mode (interactive)
npm run e2e --ui

# Run tests in headed mode (see browser windows)
npm run e2e --headed

# Run tests in debug mode (step through)
npm run e2e --debug
```

## Writing Tests

Tests should be placed in this `e2e/` directory with `.spec.ts` extension.

Example test structure:

```typescript
import { test, expect } from "@playwright/test";

test("test name", async ({ page }) => {
  await page.goto("/");
  // Your test code here
});
```

## Dependencies

All dependencies installed with exact versions (`--save-exact`):

- `@playwright/test`: Main testing framework
- Browsers: Automatically installed with `npx playwright install`
