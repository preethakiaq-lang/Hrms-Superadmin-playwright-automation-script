# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Useroles.feature.spec.js >> HRMS super Admin panel userandroles management >> Verify user and roles management page content >> Example #3
- Location: .features-gen\features\Useroles.feature.spec.js:35:9

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for locator('//span[text()=\'Users & Roles\']')

```

```
Error: browserContext.close: Protocol error (Target.disposeBrowserContext): Failed to find context with id E688CB88468AC50E14D59313A4304477
```