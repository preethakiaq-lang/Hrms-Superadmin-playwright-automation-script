# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Homepage.feature.spec.js >> HRMS super Admin panel Homepage >> Verify Dashboard details and functions
- Location: .features-gen\features\Homepage.feature.spec.js:10:7

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('//div[@class=\'h-64 w-full\']')
Expected pattern: /Tenant Growth/
Received string:  ""
Timeout: 5000ms

Call log:
  - Expect "toHaveText" locator('//div[@class=\'h-64 w-full\']') with timeout 5000ms
  - waiting for locator('//div[@class=\'h-64 w-full\']')
    13 × locator resolved to <div class="h-64 w-full">…</div>
       - unexpected value ""

```

```yaml
- img
```

# Test source

```ts
  1  | import { createBdd } from "playwright-bdd";
  2  | import { LoginPage } from "../pages/LoginPage";
  3  | import { expect } from "allure-playwright";
  4  | import { Homepage } from "../pages/Homepage"
  5  | 
  6  | 
  7  | const { Given, When, Then, Before } = createBdd();
  8  | /** @type {LoginPage} */
  9  | let loginPage;
  10 | /** @type {Homepage} */
  11 | let homepage;
  12 | 
  13 | Before(async ({ page }) => {
  14 |   loginPage = new LoginPage(page);
  15 |   homepage = new Homepage(page);
  16 | });
  17 | 
  18 |  When('user login superadmin page successfully', async ({page}) => {
  19 |     await loginPage.navigateToLoginPage()
  20 |    await loginPage.dologin('superadmin@hrms.com','SuperAdmin@123!')
  21 | });
  22 | 
  23 | Given('user validates the dashboard page content', async ({}) => {
  24 |   await expect(homepage.dashboardcards).toBeVisible();
  25 |   await expect(homepage.dashboardcards).toHaveCount(1);
  26 |   const cardTexts = await homepage.dashboardcards.allTextContents();
  27 |   console.log(cardTexts.join('\n'));
  28 | });
  29 | 
  30 |   
  31 | 
  32 | When('user should see Tenant Growth and onboarding Trend', async ({}) => {
  33 |   await expect(homepage.tenantgrowthsection).toBeVisible();
  34 |   await expect(homepage.onboardingtrendsection).toBeVisible();
  35 |   await expect(homepage.tenantgrowthsection).toHaveText(/Tenant Growth/);
  36 |   await expect(homepage.onboardingtrendsection).toHaveText(/Onboarding Trend/)
  37 |   console.log(await homepage.tenantgrowthsection.textContent());
> 38 |   console.log(await homepage.onboardingtrendsection.textContent());
     |                                                                     ^ Error: expect(locator).toHaveText(expected) failed
  39 | });
  40 | 
  41 | Then('user should see micosevices and  infrastucture Telemetry', async ({}) => {
  42 |   await expect(homepage.microsservicessection).toBeVisible();
  43 |   await expect(homepage.infrastucturetelemetrysection).toBeVisible();
  44 |   console.log(await homepage.microsservicessection.textContent());
  45 |   console.log(await homepage.infrastucturetelemetrysection.textContent());
  46 | });
  47 | 
  48 |   
  49 | 
  50 | 
  51 | 
  52 | 
```