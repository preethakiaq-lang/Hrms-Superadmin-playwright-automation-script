# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Features.feature.spec.js >> HRMS super Admin panel >> HRMS super Admin login functionality >> Example #5
- Location: .features-gen\features\Features.feature.spec.js:40:9

# Error details

```
Error: expect(locator).toHaveValue(expected) failed

Locator:  locator('//input[@type=\'password\']')
Expected: "SuperAdmin@123!"
Received: ""
Timeout:  5000ms

Call log:
  - Expect "toHaveValue" locator('//input[@type=\'password\']') with timeout 5000ms
  - waiting for locator('//input[@type=\'password\']')
    13 × locator resolved to <input value="" required="" type="password" placeholder="••••••••" class="w-full py-2.5 px-3.5 pr-10 text-sm border border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"/>
       - unexpected value ""

```

```yaml
- textbox "••••••••"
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
  29 |   await loginPage.enterEmailid(Password)
  30 |   await expect(loginPage.passwordInput).toHaveValue(Password)
  31 | 
  32 |  
> 33 | });
     |                                                                ^ Error: expect(locator).toHaveValue(expected) failed
  34 | 
  35 | When('user clicks Remember session', async ({}) => {
  36 |  await loginPage.remembersession()
  37 | });
  38 | 
  39 | Then('user validates the login functionality {string} and {string}', async ({page}, status, Expectedmessage) => {
  40 |    await loginPage.clickSignInbutton()
  41 |     switch (status.trim().toLowerCase()) {
  42 |       case 'failure':
  43 |         await expect(loginPage.errormessage).toContainText( expectedMessage.trim());
  44 |         const errormessage = await loginPage.errormessage.textContent()
  45 |         console.log('Error message displayed:' + errormessage)
  46 |         break;
  47 |       case 'success':
  48 |         await expect(page).not.toHaveURL(/adminlogin/);
  49 |         await expect(page).toHaveTitle(/dashboard/)
  50 |         await expect(page).toHaveTitle('Platform Super Admin')
  51 |         break;
  52 |       default:
  53 |         throw new Error(`Unknown status: ${status}`);
  54 |     }
  55 |   }
  56 |   );
  57 | 
```