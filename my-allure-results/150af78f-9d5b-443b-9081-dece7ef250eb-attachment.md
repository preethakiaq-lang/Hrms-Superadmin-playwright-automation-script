# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Features.feature.spec.js >> HRMS super Admin panel >> HRMS super Admin login functionality >> Example #5
- Location: .features-gen\features\Features.feature.spec.js:36:9

# Error details

```
Error: expect(page).toHaveTitle(expected) failed

Expected: "Platform Super Admin"
Received: "hrms-super-admin"
Timeout:  5000ms

Call log:
  - Expect "toHaveTitle" with timeout 5000ms
    13 × locator resolved to <html lang="en">…</html>
       - unexpected value "hrms-super-admin"

```

```yaml
- region "Notifications Alt+T"
- navigation:
  - button "Toggle Sidebar"
  - text: HRMS Platform Super Admin
  - textbox "Search tenants, subscriptions, modules..."
  - text: Cluster Healthy
  - button "Notifications"
  - button "S superadmin@hrms.com Root Administrator"
- complementary:
  - text: Super Admin Platform Console
  - textbox "Search navigation..."
  - link "Global Dashboard":
    - /url: /dashboard
  - link "Tenant Management":
    - /url: /tenant
  - button "Users & Roles"
  - link "Subscription & Billing":
    - /url: /subscription_billing
  - link "Notification Templates":
    - /url: /notification_templates
  - link "Analytics & Reports":
    - /url: /analytics_reports
  - link "Support & Feedback":
    - /url: /support_feedback
  - text: Services Online 13/13
- heading "Platform Operations Console" [level=1]
- paragraph: Real-time multi-tenant infrastructure, revenue analytics, and microservices health
- button "Refresh Telemetry"
- text: "Total Tenants 3 2 Active • 0 Trial Monthly Revenue (MRR) $198 Est. Annual: $2,376 Allocated Licenses 150 Across 2 active organizations Database Strategy 3 Shared 0 Dedicated • Supabase PostgreSQL 17"
- heading "Tenant Growth & Onboarding Trend" [level=2]
- text: Monthly Aggregation
- img
- heading "Plan Distribution" [level=2]
- text: Tiers
- img
- heading "Microservices & Infrastructure Telemetry" [level=2]
- text: HEALTHY Postgres (Supabase SSL) Kafka Broker :9092 Redis Cache :6379 API Gateway Port 3000 15ms Employee Port 3001 16ms Attendance Port 3002 16ms Auth Port 3003 15ms Leave Port 3004 16ms Payroll Port 3005 16ms Recruitment Port 3006 21ms Notification Port 3008 22ms Shift Port 3009 20ms Tenant Port 3010 22ms Ticket Port 3011 21ms Exit Port 3012 19ms Asset Port 3013 19ms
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
  36 |  await loginPage.remembersession()
  37 | });
  38 | 
  39 | 
  40 |   Then('user validates the login functionality {string}', async ({page}, status) => {
  41 |  await loginPage.clickSignInbutton()
  42 |     switch (status.trim().toLowerCase()) {
  43 |       case 'failure':
  44 |         await expect(loginPage.errormessage).toBeVisible()
  45 |         const errormessage = await loginPage.errormessage.textContent()
  46 |         console.log('Error message displayed:' + errormessage)
  47 |         break;
  48 |       case 'success':
  49 |         await expect(loginPage.page).toHaveURL(/dashboard/)
> 50 |         await expect(loginPage.page).toHaveTitle('Platform Super Admin')
     |                                                           ^ Error: expect(page).toHaveTitle(expected) failed
  51 |         break;
  52 |       default:
  53 |         throw new Error(`Unknown status: ${status}`);
  54 |     }
  55 | });
  56 |   
  57 | 
  58 | 
  59 | 
  60 | 
```