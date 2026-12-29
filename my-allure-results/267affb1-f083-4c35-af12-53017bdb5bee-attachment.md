# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Analyticsandreports.feature.spec.js >> HRMS super Admin panel Notification module >> Verify Total Organizations card count with page content
- Location: .features-gen\features\Analyticsandreports.feature.spec.js:16:7

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 0
Received: 5
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - region "Notifications Alt+T":
    - generic [ref=e4]:
      - text: Welcome back, Super Admin!
      - button "close" [ref=e8] [cursor=pointer]
      - generic [ref=e11]:
        - progressbar "notification timer"
  - generic [ref=e13]:
    - navigation [ref=e14]:
      - generic [ref=e15]:
        - generic [ref=e16]:
          - button "Toggle Sidebar" [ref=e17] [cursor=pointer]
          - generic [ref=e19]:
            - generic [ref=e20]: HRMS
            - generic [ref=e21]: Platform Super Admin
        - textbox "Search tenants, subscriptions, modules..." [ref=e26]
        - generic [ref=e27]:
          - generic [ref=e28]: Cluster Healthy
          - button "Notifications" [ref=e31] [cursor=pointer]
          - button "S superadmin@hrms.com Root Administrator" [ref=e36] [cursor=pointer]:
            - generic [ref=e37]: S
            - generic [ref=e38]:
              - generic [ref=e39]: superadmin@hrms.com
              - generic [ref=e40]: Root Administrator
    - generic [ref=e43]:
      - complementary [ref=e45]:
        - generic [ref=e46]:
          - generic [ref=e52]:
            - generic [ref=e53]: Super Admin
            - generic [ref=e54]: Platform Console
          - textbox "Search navigation..." [ref=e60]
        - generic [ref=e61]:
          - link "Global Dashboard" [ref=e62]:
            - /url: /dashboard
          - link "Tenant Management" [ref=e69]:
            - /url: /tenant
          - button "Users & Roles" [ref=e76] [cursor=pointer]
          - link "Subscription & Billing" [ref=e86]:
            - /url: /subscription_billing
          - link "Notification Templates" [ref=e92]:
            - /url: /notification_templates
          - link "Analytics & Reports" [ref=e97]:
            - /url: /analytics_reports
          - link "Support & Feedback" [ref=e101]:
            - /url: /support_feedback
        - generic [ref=e107]:
          - generic [ref=e108]: Services Online
          - generic [ref=e111]: 13/13
      - generic [ref=e113]:
        - generic [ref=e114]:
          - generic [ref=e115]:
            - heading "Platform Analytics & Operational Reports" [level=1] [ref=e116]
            - paragraph [ref=e119]: Real telemetry reports derived from multi-tenant databases and microservice telemetry
          - button "Refresh Reports" [ref=e120] [cursor=pointer]
        - generic [ref=e126]:
          - generic [ref=e128]:
            - text: Total Organizations
            - generic [ref=e129]: "5"
            - generic [ref=e130]: 2 Active Organizations
          - generic [ref=e137]:
            - text: Allocated Licenses
            - generic [ref=e138]: "210"
            - generic [ref=e139]: Total platform users
          - generic [ref=e147]:
            - text: Monthly Revenue (MRR)
            - generic [ref=e148]: $198
            - generic [ref=e149]: Live calculation
          - generic [ref=e154]:
            - text: Microservices Health
            - generic [ref=e155]: 13/13
            - generic [ref=e156]: All Services Operational
        - generic [ref=e161]:
          - heading "Subscription Plan Breakdown Report" [level=2] [ref=e162]
          - generic [ref=e167]:
            - generic [ref=e168]:
              - generic [ref=e169]:
                - generic [ref=e170]: Professional
                - generic [ref=e171]: Subscribed Tenants
              - generic [ref=e172]: "4"
            - generic [ref=e173]:
              - generic [ref=e174]:
                - generic [ref=e175]: Business
                - generic [ref=e176]: Subscribed Tenants
              - generic [ref=e177]: "1"
        - generic [ref=e178]:
          - generic [ref=e179]:
            - heading "Tenant Provisioning & Telemetry Log" [level=2] [ref=e180]
            - generic [ref=e184]: Latest Active Records
          - table [ref=e186]:
            - rowgroup [ref=e187]:
              - row [ref=e188]:
                - columnheader "Organization" [ref=e189]
                - columnheader "Tenant Code" [ref=e190]
                - columnheader "Plan Tier" [ref=e191]
                - columnheader "Database Model" [ref=e192]
                - columnheader "Licenses" [ref=e193]
                - columnheader "Status" [ref=e194]
            - rowgroup [ref=e195]:
              - row [ref=e196]:
                - cell "Test Tenant" [ref=e197]
                - cell "TT002" [ref=e198]
                - cell "Professional" [ref=e199]
                - cell "SHARED" [ref=e200]
                - cell "10" [ref=e201]
                - cell "Inactive" [ref=e202]
              - row [ref=e203]:
                - cell "zczvczxv" [ref=e204]
                - cell "XVCXV" [ref=e205]
                - cell "Professional" [ref=e206]
                - cell "DEDICATED" [ref=e207]
                - cell "50" [ref=e208]
                - cell "Active" [ref=e209]
              - row [ref=e210]:
                - cell "company" [ref=e211]
                - cell "12345" [ref=e212]
                - cell "Business" [ref=e213]
                - cell "SHARED" [ref=e214]
                - cell "50" [ref=e215]
                - cell "Inactive" [ref=e216]
              - row [ref=e217]:
                - cell "Test 1" [ref=e218]
                - cell "TEST10002" [ref=e219]
                - cell "Professional" [ref=e220]
                - cell "SHARED" [ref=e221]
                - cell "50" [ref=e222]
                - cell "Inactive" [ref=e223]
              - row [ref=e224]:
                - cell "Test Tech" [ref=e225]
                - cell "TESTTECH0001" [ref=e226]
                - cell "Professional" [ref=e227]
                - cell "SHARED" [ref=e228]
                - cell "50" [ref=e229]
                - cell "Active" [ref=e230]
```

# Test source

```ts
  1   | import { createBdd } from "playwright-bdd";
  2   | import { expect } from "allure-playwright";
  3   | import { Analyticspage } from "../pages/Analyticpage.js";
  4   | const { Given, When, Then, Before } = createBdd();
  5   | 
  6   | /** @type {Analyticspage} */
  7   | let analyticspage;
  8   | 
  9   | Before(async ({ page }) => {
  10  |   analyticspage = new Analyticspage(page);
  11  | });
  12  | 
  13  | When('user navigates to Analytics and Reports page', async ({}) => {
  14  |   await analyticspage.verifyanalyticspage();
  15  |   
  16  | });
  17  | 
  18  | Then('user should see Platform Analytics and Operational Reports heading', async ({}) => {
  19  |  await expect(analyticspage.analyticspageheader).toBeVisible();
  20  |  const pageContent = await analyticspage.analyticspageheader.textContent();
  21  |   console.log("Analytics and Reports Page Heading:", pageContent);
  22  | });
  23  | 
  24  | When('user verifies the summary cards  of analytics and reports page content', async ({}) => {
  25  |  await expect(analyticspage.analyticspagecontent).toBeVisible();
  26  |  const pageContent = await analyticspage.analyticspagecontent.textContent();
  27  |   console.log("Analytics and Reports Page Content:", pageContent);
  28  | });
  29  | 
  30  | Then('user verifies Total Organizations count with page content', async ({}) => {
  31  |  await expect(analyticspage.totalorganizations).toBeVisible();
  32  |  const pageContent = await analyticspage.totalorganizations.textContent();
  33  |   console.log("Total Organizations Count:", pageContent);
  34  | });
  35  | 
  36  | Then('user verifies Allocated Licenses count with page content', async ({}) => {  // Step: Then user verifies Allocated Licenses count with page content
  37  |  await expect(analyticspage.totalallocatedlicenses).toBeVisible();
  38  |  const pageContent = await analyticspage.totalallocatedlicenses.textContent();
  39  |   console.log("Allocated Licenses Count:", pageContent);
  40  | });
  41  | 
  42  | Then('user verifies Monthly Revenue with page content', async ({}) => {
  43  |   await expect(analyticspage.monthlyrevenue).toBeVisible();
  44  |   const pageContent = await analyticspage.monthlyrevenue.textContent();
  45  |   console.log("Monthly Revenue:", pageContent);
  46  | });
  47  | 
  48  | Then('user verifies Microservices Health count with page content', async ({}) => {
  49  |   await expect(analyticspage.microserviceshealth).toBeVisible();
  50  |   const pageContent = await analyticspage.microserviceshealth.textContent();
  51  |   console.log("Microservices Health Count:", pageContent);
  52  | });
  53  | 
  54  | Then('user should see Subscription Plan Breakdown Report section', async ({}) => {
  55  |   await expect(analyticspage.tenanttelemetry).toBeVisible();
  56  |   const pageContent = await analyticspage.tenanttelemetry.textContent();
  57  |   console.log("Subscription Plan Breakdown Report Section:", pageContent);
  58  | });
  59  | 
  60  | Then('user should see Tenant Provisioning and Telemetry Log section', async ({}) => {
  61  |  await expect(analyticspage.telemetrycontent).toBeVisible();
  62  |  const pageContent = await analyticspage.telemetrycontent.textContent();
  63  |   console.log("Tenant Provisioning and Telemetry Log Section:", pageContent);
  64  | });
  65  | 
  66  | When('user clicks the Refresh Reports button', async ({}) => {
  67  |   await analyticspage.refreshbuttonclick();
  68  | });
  69  | 
  70  | Then('user verifies updated reports with page content', async ({}) => {
  71  |   
  72  |   await expect(analyticspage.analyticspagecontent).toBeVisible();
  73  |   const pageContent = await analyticspage.analyticspagecontent.textContent();
  74  |   console.log("Updated Analytics and Reports Page Content:", pageContent);
  75  | });
  76  | 
  77  | Then('user validates the Totalorganisation count to equalwith telemetrylog organisationcount', async ({}) => {
  78  |   const summaryText = await analyticspage.totalorganizations.textContent();
  79  |   const summaryCount = Number(summaryText?.trim());
  80  |   const telemetryCount = await analyticspage.telemetrytable
  81  |     .locator("tbody tr")
  82  |     .count();
  83  | 
  84  |   if (await analyticspage.notenantmessage.isVisible()) {
  85  |     expect(telemetryCount).toBe(0);
  86  |     return;
  87  |   }
> 88  |   expect(summaryCount).toBe(telemetryCount);
      |                        ^ Error: expect(received).toBe(expected) // Object.is equality
  89  | });
  90  | 
  91  | Then('user validates the allocatedlicense value with telemetrylog licensecountvaluetotal', async ({}) => {
  92  |   const summaryText = await analyticspage.totalallocatedlicenses.textContent();
  93  |   const summaryLicenses = Number(summaryText.replace(/[^0-9]/g, ""));
  94  |   const values = await analyticspage.telemetrytable.locator("tbody tr td:nth-child(5)").allTextContents();
  95  |   const telemetryLicenses = values.reduce((total, value) => total + Number(value.trim()), 0);
  96  | 
  97  |   if (await analyticspage.notenantmessage.isVisible()) {
  98  |     expect(telemetryLicenses).toBe(0);
  99  |     return;
  100 |   }
  101 |   expect(summaryLicenses).toBe(telemetryLicenses);
  102 | });
  103 | 
  104 | Then('user validates professional count in subscription plan to be equal with telemetrylog professional', async ({}) => {
  105 |   if (await analyticspage.notenantmessage.isVisible()) {
  106 |     await expect(analyticspage.notenantmessage).toBeVisible();
  107 |     return;
  108 |   }
  109 |   const breakdownText = await analyticspage.getSubscriptionPlanBreakdownText();
  110 |   const planCount = Number(breakdownText.match(/Professional[\s\S]*?Subscribed Tenants[\s\S]*?(\d+)/)?.[1]);
  111 |   const planValues = await analyticspage.telemetrytable.locator("tbody tr td:nth-child(3)").allTextContents();
  112 |   const professionalRows = planValues.filter((value) => value.trim() === "Professional").length;
  113 | 
  114 |   expect(planCount).toBe(professionalRows);
  115 | });
  116 | 
  117 | Then('user validates Business count in subscription plan to be qual with telemetrylog business', async ({}) => {
  118 |   if (await analyticspage.notenantmessage.isVisible()) {
  119 |     await expect(analyticspage.notenantmessage).toBeVisible();
  120 |     return;
  121 |   }
  122 |   const breakdownText = await analyticspage.getSubscriptionPlanBreakdownText();
  123 |   const planCount = Number(breakdownText.match(/Business[\s\S]*?Subscribed Tenants[\s\S]*?(\d+)/)?.[1]);
  124 |   const planValues = await analyticspage.telemetrytable.locator("tbody tr td:nth-child(3)").allTextContents();
  125 |   const businessRows = planValues.filter((value) => value.trim() === "Business").length;
  126 | 
  127 |   expect(planCount).toBe(businessRows);
  128 | });
```