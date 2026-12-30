# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Features.feature.spec.js >> HRMS super Admin panel >> HRMS super Admin login functionality >> Example #4
- Location: .features-gen\features\Features.feature.spec.js:35:9

# Error details

```
TypeError: Cannot read properties of undefined (reading 'passwordInput')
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
            - button [active] [ref=e19]
        - generic [ref=e26] [cursor=pointer]:
          - checkbox "Remember session" [ref=e27]
          - generic [ref=e28]: Remember session
        - button "Sign In to Platform Console" [ref=e29] [cursor=pointer]
    - generic [ref=e31]:
      - heading "Enterprise Multi-Tenant HRMS" [level=2] [ref=e32]
      - paragraph [ref=e33]: Centralized orchestration engine for tenant provisioning, multi-tenant databases, RBAC governance, and platform health.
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
  43 |       case 'emptyfailure':
  44 |         const validationmessage = await loginPage.emailIdInput.evaluate((el) => el.validationMessage);
  45 |                 console.log("Validation Message:", validationmessage);
  46 |                 expect(validationmessage).toBe("Please fill out this field.");
  47 |         break;
  48 |       case 'failure':
  49 |         await expect(loginPage.errormessage).toBeVisible()
  50 |         const errormessage = await loginPage.errormessage.textContent()
  51 |         console.log('Error message displayed:' + errormessage)
  52 | 
  53 |         break;
  54 |   
  55 |       case 'success':
  56 |         await expect(loginPage.page).toHaveURL(/dashboard/)
  57 |         await expect(loginPage.page).toHaveTitle('hrms-super-admin')
  58 |         break;
  59 |       default:
  60 |         throw new Error(`Unknown status: ${status}`);
  61 |     }
  62 | 
  63 |     
  64 | });
  65 | 
  66 | Then('user validates the visible eye symbol of password', async ({}) => {
  67 |   await loginPage.showPassword()
> 68 |  await expect(this.passwordInput).toHaveAttribute("type", "text")
     |                    ^ TypeError: Cannot read properties of undefined (reading 'passwordInput')
  69 |   console.log("visible password after clicking eye symbol")
  70 | });
  71 | 
  72 | 
  73 | 
  74 | 
  75 | 
```