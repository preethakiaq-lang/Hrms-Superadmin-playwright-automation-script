# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Analyticsandreports.feature.spec.js >> HRMS super Admin panel Notification module >> Verify Total Organizations card count with page content
- Location: .features-gen\features\Analyticsandreports.feature.spec.js:16:7

# Error details

```
TypeError: Cannot read properties of undefined (reading 'context')
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - region "Notifications Alt+T":
    - alert [ref=e4]:
      - text: Welcome back, Super Admin!
      - button "close" [ref=e8] [cursor=pointer]
      - progressbar "notification timer" [ref=e13]
  - generic [ref=e14]:
    - navigation [ref=e15]:
      - generic [ref=e16]:
        - generic [ref=e17]:
          - button "Toggle Sidebar" [ref=e18] [cursor=pointer]
          - generic [ref=e20]:
            - generic [ref=e21]: HRMS
            - generic [ref=e22]: Platform Super Admin
        - textbox "Search tenants, subscriptions, modules..." [ref=e27]
        - generic [ref=e28]:
          - generic [ref=e29]: Cluster Operational
          - button "Notifications" [ref=e32] [cursor=pointer]
          - button "S superadmin@hrms.com Root Administrator" [ref=e37] [cursor=pointer]:
            - generic [ref=e38]: S
            - generic [ref=e39]:
              - generic [ref=e40]: superadmin@hrms.com
              - generic [ref=e41]: Root Administrator
    - generic [ref=e44]:
      - complementary [ref=e46]:
        - generic [ref=e47]:
          - generic [ref=e53]:
            - generic [ref=e54]: Super Admin
            - generic [ref=e55]: Platform Console
          - textbox "Search navigation..." [ref=e61]
        - generic [ref=e62]:
          - link "Global Dashboard" [ref=e63] [cursor=pointer]:
            - /url: /dashboard
          - link "Tenant Management" [ref=e70] [cursor=pointer]:
            - /url: /tenant
          - button "Users & Roles" [ref=e77] [cursor=pointer]
          - link "Subscription & Billing" [ref=e87] [cursor=pointer]:
            - /url: /subscription_billing
          - link "Notification Templates" [ref=e93] [cursor=pointer]:
            - /url: /notification_templates
          - link "Analytics & Reports" [active] [ref=e98] [cursor=pointer]:
            - /url: /analytics_reports
          - link "Support & Feedback" [ref=e102] [cursor=pointer]:
            - /url: /support_feedback
        - generic [ref=e108]:
          - generic [ref=e109]: Services Online
          - generic [ref=e112]: 13/13
      - generic [ref=e114]:
        - generic [ref=e115]:
          - generic [ref=e116]:
            - heading "Platform Analytics & Operational Reports" [level=1] [ref=e117]
            - paragraph [ref=e120]: Real telemetry reports derived from multi-tenant databases and microservice telemetry
          - button "Refresh Reports" [ref=e121] [cursor=pointer]
        - generic [ref=e127]:
          - generic [ref=e129]:
            - text: Total Organizations
            - generic [ref=e130]: "5"
            - generic [ref=e131]: 2 Active Organizations
          - generic [ref=e138]:
            - text: Allocated Licenses
            - generic [ref=e139]: "210"
            - generic [ref=e140]: Total platform users
          - generic [ref=e148]:
            - text: Monthly Revenue (MRR)
            - generic [ref=e149]: $198
            - generic [ref=e150]: Live calculation
          - generic [ref=e155]:
            - text: Microservices Health
            - generic [ref=e156]: 13/13
            - generic [ref=e157]: All Services Operational
        - generic [ref=e162]:
          - heading "Subscription Plan Breakdown Report" [level=2] [ref=e163]
          - generic [ref=e168]:
            - generic [ref=e169]:
              - generic [ref=e170]:
                - generic [ref=e171]: Professional
                - generic [ref=e172]: Subscribed Tenants
              - generic [ref=e173]: "4"
            - generic [ref=e174]:
              - generic [ref=e175]:
                - generic [ref=e176]: Business
                - generic [ref=e177]: Subscribed Tenants
              - generic [ref=e178]: "1"
        - generic [ref=e179]:
          - generic [ref=e180]:
            - heading "Tenant Provisioning & Telemetry Log" [level=2] [ref=e181]
            - generic [ref=e185]: Latest Active Records
          - generic [ref=e186]:
            - heading "No Tenants Provisioned" [level=3] [ref=e192]
            - paragraph [ref=e193]: There are currently no active tenant organizations in the database.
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
  13  | When('user navigates to Analytics and Reports page', async ({page}) => {
  14  |   await analyticspage.verifyanalyticspage();
  15  |    await expect(page).toHaveURL(/analytics_reports/);
  16  |     console.log("Current Page URL:", page.url());
  17  |   
  18  | });
  19  | 
  20  | Then('user should see Platform Analytics and Operational Reports heading', async ({}) => {
  21  |   
  22  |  await expect(analyticspage.analyticspageheader).toBeVisible();
  23  |  const pageContent = await analyticspage.analyticspageheader.textContent();
> 24  |   console.log("Analytics and Reports Page Heading:", pageContent);
      |                                             ^ TypeError: Cannot read properties of undefined (reading 'context')
  25  | });
  26  | 
  27  | When('user verifies the summary cards  of analytics and reports page content', async ({}) => {
  28  |  await expect(analyticspage.analyticspagecontent).toBeVisible();
  29  |  const pageContent = await analyticspage.analyticspagecontent.textContent();
  30  |   console.log("Analytics and Reports Page Content:", pageContent);
  31  | });
  32  | 
  33  | Then('user verifies Total Organizations count with page content', async ({}) => {
  34  |  await expect(analyticspage.totalorganizations).toBeVisible();
  35  |  const pageContent = await analyticspage.totalorganizations.textContent();
  36  |   console.log("Total Organizations Count:", pageContent);
  37  | });
  38  | 
  39  | Then('user verifies Allocated Licenses count with page content', async ({}) => {  
  40  |  await expect(analyticspage.totalallocatedlicenses).toBeVisible();
  41  |  const pageContent = await analyticspage.totalallocatedlicenses.textContent();
  42  |   console.log("Allocated Licenses Count:", pageContent);
  43  | });
  44  | 
  45  | Then('user verifies Monthly Revenue with page content', async ({}) => {
  46  |   await expect(analyticspage.monthlyrevenue).toBeVisible();
  47  |   const pageContent = await analyticspage.monthlyrevenue.textContent();
  48  |   console.log("Monthly Revenue:", pageContent);
  49  | });
  50  | 
  51  | Then('user verifies Microservices Health count with page content', async ({}) => {
  52  |   await expect(analyticspage.microserviceshealth).toBeVisible();
  53  |   const pageContent = await analyticspage.microserviceshealth.textContent();
  54  |   console.log("Microservices Health Count:", pageContent);
  55  | });
  56  | 
  57  | Then('user should see Subscription Plan Breakdown Report section', async ({}) => {
  58  |   await expect(analyticspage.tenanttelemetry).toBeVisible();
  59  |   const pageContent = await analyticspage.tenanttelemetry.textContent();
  60  |   console.log("Subscription Plan Breakdown Report Section:", pageContent);
  61  | });
  62  | 
  63  | Then('user should see Tenant Provisioning and Telemetry Log section', async ({}) => {
  64  |  await expect(analyticspage.telemetrycontent).toBeVisible();
  65  |  const pageContent = await analyticspage.telemetrycontent.textContent();
  66  |   console.log("Tenant Provisioning and Telemetry Log Section:", pageContent);
  67  | });
  68  | 
  69  | When('user clicks the Refresh Reports button', async ({}) => {
  70  |   await analyticspage.refreshbuttonclick();
  71  | });
  72  | 
  73  | Then('user verifies updated reports with page content', async ({}) => {
  74  |   
  75  |   await expect(analyticspage.analyticspagecontent).toBeVisible();
  76  |   const pageContent = await analyticspage.analyticspagecontent.textContent();
  77  |   console.log("Updated Analytics and Reports Page Content:", pageContent);
  78  | });
  79  | 
  80  | Then('user validates the Totalorganisation count to equalwith telemetrylog organisationcount', async ({}) => {
  81  |   const summaryText = await analyticspage.totalorganizations.textContent();
  82  |   const summaryCount = Number(summaryText?.trim());
  83  |   const telemetryCount = await analyticspage.telemetrytable.locator("tbody tr").count();
  84  | 
  85  |   if (await analyticspage.notenantmessage.isVisible()) {
  86  |     expect(telemetryCount).toBe(0);
  87  |     return;
  88  |   }
  89  |   expect(summaryCount).toBe(telemetryCount);
  90  | });
  91  | 
  92  | Then('user validates the allocatedlicense value with telemetrylog licensecountvaluetotal', async ({}) => {
  93  |   const summaryText = await analyticspage.totalallocatedlicenses.textContent();
  94  |   const summaryLicenses = Number(summaryText.replace(/[^0-9]/g, ""));
  95  |   const values = await analyticspage.telemetrytable.allTextContents();
  96  |   const telemetryLicenses = values.reduce((total, value) => total + Number(value.trim()), 0);
  97  | 
  98  |   if (await analyticspage.notenantmessage.isVisible()) {
  99  |     expect(telemetryLicenses).toBe(0);
  100 |     return;
  101 |   }
  102 |   expect(summaryLicenses).toBe(telemetryLicenses);
  103 | });
  104 | 
  105 | Then('user validates professional count in subscription plan to be equal with telemetrylog professional', async ({}) => {
  106 |   if (await analyticspage.notenantmessage.isVisible()) {
  107 |     await expect(analyticspage.notenantmessage).toBeVisible();
  108 |     return;
  109 |   }
  110 |   const breakdownText = await analyticspage.getSubscriptionPlanBreakdownText();
  111 |   const planCount = Number(breakdownText.match(/Professional[\s\S]*?Subscribed Tenants[\s\S]*?(\d+)/)?.[1]);
  112 |   const planValues = await analyticspage.telemetrytable2.allTextContents();
  113 |   const professionalRows = planValues.filter((value) => value.trim() === "Professional").length;
  114 | 
  115 |   expect(planCount).toBe(professionalRows);
  116 | });
  117 | 
  118 | Then('user validates Business count in subscription plan to be qual with telemetrylog business', async ({}) => {
  119 |   if (await analyticspage.notenantmessage.isVisible()) {
  120 |     await expect(analyticspage.notenantmessage).toBeVisible();
  121 |     return;
  122 |   }
  123 |   const breakdownText = await analyticspage.getSubscriptionPlanBreakdownText();
  124 |   const planCount = Number(breakdownText.match(/Business[\s\S]*?Subscribed Tenants[\s\S]*?(\d+)/)?.[1]);
```