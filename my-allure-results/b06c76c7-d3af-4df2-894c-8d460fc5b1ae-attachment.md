# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Analyticsandreports.feature.spec.js >> HRMS super Admin panel Notification module >> Verify Platform Analytics page heading
- Location: .features-gen\features\Analyticsandreports.feature.spec.js:11:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('//h1[text()=\'Platform Analytics & Operational Reports\']')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('//h1[text()=\'Platform Analytics & Operational Reports\']') with timeout 5000ms
  - waiting for locator('//h1[text()=\'Platform Analytics & Operational Reports\']')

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
- heading "Platform Analytics & Operational Reports" [level=1]
- paragraph: Real telemetry reports derived from multi-tenant databases and microservice telemetry
- button "Refresh Reports"
- text: Total Organizations 5 2 Active Organizations Allocated Licenses 210 Total platform users Monthly Revenue (MRR) $198 Live calculation Microservices Health 13/13 All Services Operational
- heading "Subscription Plan Breakdown Report" [level=2]
- text: Professional Subscribed Tenants 4 Business Subscribed Tenants 1
- heading "Tenant Provisioning & Telemetry Log" [level=2]
- text: Latest Active Records
- table:
  - rowgroup:
    - row "Organization Tenant Code Plan Tier Database Model Licenses Status":
      - columnheader "Organization"
      - columnheader "Tenant Code"
      - columnheader "Plan Tier"
      - columnheader "Database Model"
      - columnheader "Licenses"
      - columnheader "Status"
  - rowgroup:
    - row "Test Tenant TT002 Professional SHARED 10 Inactive":
      - cell "Test Tenant"
      - cell "TT002"
      - cell "Professional"
      - cell "SHARED"
      - cell "10"
      - cell "Inactive"
    - row "zczvczxv XVCXV Professional DEDICATED 50 Active":
      - cell "zczvczxv"
      - cell "XVCXV"
      - cell "Professional"
      - cell "DEDICATED"
      - cell "50"
      - cell "Active"
    - row "company 12345 Business SHARED 50 Inactive":
      - cell "company"
      - cell "12345"
      - cell "Business"
      - cell "SHARED"
      - cell "50"
      - cell "Inactive"
    - row "Test 1 TEST10002 Professional SHARED 50 Inactive":
      - cell "Test 1"
      - cell "TEST10002"
      - cell "Professional"
      - cell "SHARED"
      - cell "50"
      - cell "Inactive"
    - row "Test Tech TESTTECH0001 Professional SHARED 50 Active":
      - cell "Test Tech"
      - cell "TESTTECH0001"
      - cell "Professional"
      - cell "SHARED"
      - cell "50"
      - cell "Active"
```

# Test source

```ts
  1  | import { createBdd } from "playwright-bdd";
  2  | import { expect } from "allure-playwright";
  3  | import { Analyticspage } from "../pages/Analyticpage.js";
  4  | const { Given, When, Then, Before } = createBdd();
  5  | 
  6  | /** @type {Analyticspage} */
  7  | let analyticspage;
  8  | 
  9  | Before(async ({ page }) => {
  10 |   analyticspage = new Analyticspage(page);
  11 | });
  12 | 
  13 | When('user navigates to Analytics and Reports page', async ({}) => {
  14 |   await analyticspage.verifyanalyticspage();
  15 |   
  16 | });
  17 | 
  18 | Then('user should see Platform Analytics and Operational Reports heading', async ({}) => {
> 19 |  await expect(analyticspage.analyticspageheader).toBeVisible();
     |                                                  ^ Error: expect(locator).toBeVisible() failed
  20 |  const pageContent = await analyticspage.analyticspageheader.textContent();
  21 |   console.log("Analytics and Reports Page Heading:", pageContent);
  22 | });
  23 | 
  24 | When('user verifies the summary cards  of analytics and reports page content', async ({}) => {
  25 |  await expect(analyticspage.analyticspagecontent).toBeVisible();
  26 |  const pageContent = await analyticspage.analyticspagecontent.textContent();
  27 |   console.log("Analytics and Reports Page Content:", pageContent);
  28 | });
  29 | 
  30 | Then('user verifies Total Organizations count with page content', async ({}) => {
  31 |  await expect(analyticspage.totalorganizations).toBeVisible();
  32 |  const pageContent = await analyticspage.totalorganizations.textContent();
  33 |   console.log("Total Organizations Count:", pageContent);
  34 | });
  35 | 
  36 | Then('user verifies Allocated Licenses count with page content', async ({}) => {  // Step: Then user verifies Allocated Licenses count with page content
  37 |  await expect(analyticspage.totalallocatedlicenses).toBeVisible();
  38 |  const pageContent = await analyticspage.totalallocatedlicenses.textContent();
  39 |   console.log("Allocated Licenses Count:", pageContent);
  40 | });
  41 | 
  42 | Then('user verifies Monthly Revenue with page content', async ({}) => {
  43 |   await expect(analyticspage.monthlyrevenue).toBeVisible();
  44 |   const pageContent = await analyticspage.monthlyrevenue.textContent();
  45 |   console.log("Monthly Revenue:", pageContent);
  46 | });
  47 | 
  48 | Then('user verifies Microservices Health count with page content', async ({}) => {
  49 |   await expect(analyticspage.microserviceshealth).toBeVisible();
  50 |   const pageContent = await analyticspage.microserviceshealth.textContent();
  51 |   console.log("Microservices Health Count:", pageContent);
  52 | });
  53 | 
  54 | Then('user should see Subscription Plan Breakdown Report section', async ({}) => {
  55 |   await expect(analyticspage.tenanttelemetry).toBeVisible();
  56 |   const pageContent = await analyticspage.tenanttelemetry.textContent();
  57 |   console.log("Subscription Plan Breakdown Report Section:", pageContent);
  58 | });
  59 | 
  60 | Then('user should see Tenant Provisioning and Telemetry Log section', async ({}) => {
  61 |  await expect(analyticspage.telemetrycontent).toBeVisible();
  62 |  const pageContent = await analyticspage.telemetrycontent.textContent();
  63 |   console.log("Tenant Provisioning and Telemetry Log Section:", pageContent);
  64 | });
  65 | 
  66 | When('user clicks the Refresh Reports button', async ({}) => {
  67 |   await analyticspage.refreshbuttonclick();
  68 | });
  69 | 
  70 | Then('user verifies updated reports with page content', async ({}) => {
  71 |   
  72 |   await expect(analyticspage.analyticspagecontent).toBeVisible();
  73 |   const pageContent = await analyticspage.analyticspagecontent.textContent();
  74 |   console.log("Updated Analytics and Reports Page Content:", pageContent);
  75 | });
```