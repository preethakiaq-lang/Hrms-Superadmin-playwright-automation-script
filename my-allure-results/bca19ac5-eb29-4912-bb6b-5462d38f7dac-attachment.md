# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Homepage.feature.spec.js >> HRMS super Admin panel Homepage >> Verify Dashboard details and functions
- Location: .features-gen\features\Homepage.feature.spec.js:10:7

# Error details

```
TypeError: homepage.dashboardcards.allTextContent is not a function
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - region "Notifications Alt+T"
  - generic [ref=e3]:
    - generic [ref=e5]:
      - generic [ref=e6]: HRMS Platform Console
      - heading "Platform Super Admin" [level=1] [ref=e9]
      - paragraph [ref=e10]: Sign in to manage tenants, subscriptions, and platform infrastructure
      - generic [ref=e11]:
        - generic [ref=e12]:
          - generic [ref=e13]: Super Admin Email
          - textbox "admin@hrms.com" [ref=e14]: superadmin@hrms.com
        - generic [ref=e15]:
          - generic [ref=e16]: Password
          - generic [ref=e17]:
            - textbox "••••••••" [ref=e18]: SuperAdmin@123!
            - button [ref=e19]
        - generic [ref=e24] [cursor=pointer]:
          - checkbox "Remember session" [ref=e25]
          - generic [ref=e26]: Remember session
        - button "Authenticating..." [disabled] [ref=e27] [cursor=pointer]
    - generic [ref=e31]:
      - heading "Enterprise Multi-Tenant HRMS" [level=2] [ref=e32]
      - paragraph [ref=e33]: Centralized orchestration engine for tenant provisioning, multi-tenant databases, RBAC governance, and platform health.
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
  24 |   const alltext =await homepage.dashboardcards.allTextContent();
  25 |   console.log(alltext.join('\n'))
  26 | });
  27 | 
  28 | When('user should see Tenant Growth and onboarding Trend', async ({}) => {
  29 |   
> 30 | });
     |                                                 ^ TypeError: homepage.dashboardcards.allTextContent is not a function
  31 | 
  32 | Then('user should see micosevices and  infrastucture Telemetry', async ({}) => {
  33 |   
  34 | });
  35 | 
  36 |   
  37 | 
  38 | 
  39 | 
  40 | 
```