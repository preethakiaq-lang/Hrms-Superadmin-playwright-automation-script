# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Features.feature.spec.js >> HRMS super Admin panel >> HRMS super Admin login functionality >> Example #1
- Location: .features-gen\features\Features.feature.spec.js:8:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('//*[@class=\'Toastify__toast-container Toastify__toast-container--top-right\']')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('//*[@class=\'Toastify__toast-container Toastify__toast-container--top-right\']') with timeout 5000ms
  - waiting for locator('//*[@class=\'Toastify__toast-container Toastify__toast-container--top-right\']')

```

```yaml
- region "Notifications Alt+T"
- text: HRMS Platform Console
- heading "Platform Super Admin" [level=1]
- paragraph: Sign in to manage tenants, subscriptions, and platform infrastructure
- text: Super Admin Email
- textbox "admin@hrms.com": super@hrms.com
- text: Password
- textbox "••••••••": SuperAdmin@123!
- button
- checkbox "Remember session" [checked]
- text: Remember session
- button "Authenticating..." [disabled]
- heading "Enterprise Multi-Tenant HRMS" [level=2]
- paragraph: Centralized orchestration engine for tenant provisioning, multi-tenant databases, RBAC governance, and platform health.
```

# Test source

```ts
  1  | import { createBdd } from "playwright-bdd";
  2  | import { LoginPage } from "../pages/LoginPage";
  3  | import { expect } from "allure-playwright";
  4  | 
  5  | 
  6  | 
  7  | const { Given, When, Then, Before } = createBdd();
  8  | 
  9  | /** @type {LoginPage} */
  10 | let loginPage;
  11 | 
  12 | Before(async ({ page }) => {
  13 |   loginPage = new LoginPage(page);
  14 | });
  15 | 
  16 | 
  17 | Given('User is on  super admin login page', async ({page}) => {
  18 |  await loginPage.navigateToLoginPage()
  19 |  await expect(page).toHaveURL(/adminlogin/)
  20 |  await expect(page).toHaveTitle('hrms-super-admin')
  21 | });
  22 | 
  23 | When('User enters super admin Email id {string}', async ({}, Emailid) => {
  24 |   await loginPage.enterEmailid(Emailid)
  25 |   await expect(loginPage.emailIdInput).toHaveValue(Emailid)
  26 | });
  27 | 
  28 | When('user enters super admin password {string}', async ({}, Password) => {
  29 |   await loginPage.enterPassword(Password)
  30 |   await expect(loginPage.passwordInput).toHaveValue(Password)
  31 | 
  32 |  
  33 | });
  34 | 
  35 | When('user clicks Remember session', async ({}) => {
  36 |  await loginPage.remembersessioncheck()
  37 | });
  38 | 
  39 | 
  40 |   Then('user validates the login functionality {string}', async ({page}, status) => {
  41 |  await loginPage.clickSignInbutton()
  42 |     switch (status.trim().toLowerCase()) {
  43 |       case 'failure':
> 44 |         await expect(loginPage.errormessage).toBeVisible()
     |                                                                   ^ Error: expect(locator).toBeVisible() failed
  45 |         const errormessage = await loginPage.errormessage.textContent()
  46 |         console.log('Error message displayed:' + errormessage)
  47 | 
  48 |         break;
  49 |       case 'success':
  50 |         await expect(loginPage.page).toHaveURL(/dashboard/)
  51 |         await expect(loginPage.page).toHaveTitle('hrms-super-admin')
  52 |         break;
  53 |       default:
  54 |         throw new Error(`Unknown status: ${status}`);
  55 |     }
  56 | 
  57 |     
  58 | });
  59 |   
  60 | 
  61 | 
  62 | 
  63 | 
```