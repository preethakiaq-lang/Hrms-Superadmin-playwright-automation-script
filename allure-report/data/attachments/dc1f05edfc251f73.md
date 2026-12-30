# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Analyticsandreports.feature.spec.js >> HRMS super Admin panel Notification module >> verify subsciption plan breakdown report
- Location: .features-gen\features\Analyticsandreports.feature.spec.js:34:7

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 4
Received: 1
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
          - generic [ref=e29]: Cluster Healthy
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
          - table [ref=e187]:
            - rowgroup [ref=e188]:
              - row [ref=e189]:
                - columnheader "Organization" [ref=e190]
                - columnheader "Tenant Code" [ref=e191]
                - columnheader "Plan Tier" [ref=e192]
                - columnheader "Database Model" [ref=e193]
                - columnheader "Licenses" [ref=e194]
                - columnheader "Status" [ref=e195]
            - rowgroup [ref=e196]:
              - row [ref=e197]:
                - cell "Test Tenant" [ref=e198]
                - cell "TT002" [ref=e199]
                - cell "Professional" [ref=e200]
                - cell "SHARED" [ref=e201]
                - cell "10" [ref=e202]
                - cell "Inactive" [ref=e203]
              - row [ref=e204]:
                - cell "zczvczxv" [ref=e205]
                - cell "XVCXV" [ref=e206]
                - cell "Professional" [ref=e207]
                - cell "DEDICATED" [ref=e208]
                - cell "50" [ref=e209]
                - cell "Active" [ref=e210]
              - row [ref=e211]:
                - cell "company" [ref=e212]
                - cell "12345" [ref=e213]
                - cell "Business" [ref=e214]
                - cell "SHARED" [ref=e215]
                - cell "50" [ref=e216]
                - cell "Inactive" [ref=e217]
              - row [ref=e218]:
                - cell "Test 1" [ref=e219]
                - cell "TEST10002" [ref=e220]
                - cell "Professional" [ref=e221]
                - cell "SHARED" [ref=e222]
                - cell "50" [ref=e223]
                - cell "Inactive" [ref=e224]
              - row [ref=e225]:
                - cell "Test Tech" [ref=e226]
                - cell "TESTTECH0001" [ref=e227]
                - cell "Professional" [ref=e228]
                - cell "SHARED" [ref=e229]
                - cell "50" [ref=e230]
                - cell "Active" [ref=e231]
```

# Test source

```ts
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
  79  |   const summaryCount = Number(summaryText.trim());
  80  |   const telemetryCount = await analyticspage.telemetrytable.getByRole("row").count() - 1;
  81  | 
  82  |   expect(summaryCount).toBe(telemetryCount);
  83  | });
  84  | 
  85  | Then('user validates the allocatedlicense value with telemetrylog licensecountvaluetotal', async ({}) => {
  86  |   const summaryText = await analyticspage.totalallocatedlicenses.textContent();
  87  |   const summaryLicenses = Number(summaryText.replace(/[^0-9]/g, ""));
  88  |   const licenseCells = analyticspage.telemetrytable.getByRole("row").locator("td:nth-child(5)");
  89  |   const values = await licenseCells.allTextContents();
  90  |   const telemetryLicenses = values.reduce((total, value) => total + Number(value.trim()), 0);
  91  | 
  92  |   expect(summaryLicenses).toBe(telemetryLicenses);
  93  | });
  94  | 
  95  | Then('user validates professional count in subscription plan to be equal with telemetrylog professional', async ({}) => {
  96  |   const professionalCard = analyticspage.subscriptionplanheading
  97  |     .locator("xpath=following::*[contains(normalize-space(.), 'Professional') and contains(normalize-space(.), 'Subscribed Tenants')][1]");
  98  |   const cardText = await professionalCard.textContent();
  99  |   const planCount = Number(cardText.match(/(\d+)\s*$/)?.[1]);
  100 |   const professionalRows = await analyticspage.telemetrytable
  101 |     .getByRole("row")
  102 |     .filter({ hasText: "Professional" })
  103 |     .count();
  104 | 
> 105 |   expect(planCount).toBe(professionalRows);
      |                     ^ Error: expect(received).toBe(expected) // Object.is equality
  106 | });
  107 | 
  108 | Then('user validates Business count in subscription plan to be qual with telemetrylog business', async ({}) => {
  109 |   const businessCard = analyticspage.subscriptionplanheading
  110 |     .locator("xpath=following::*[contains(normalize-space(.), 'Business') and contains(normalize-space(.), 'Subscribed Tenants')][1]");
  111 |   const cardText = await businessCard.textContent();
  112 |   const planCount = Number(cardText.match(/(\d+)\s*$/)?.[1]);
  113 |   const businessRows = await analyticspage.telemetrytable
  114 |     .getByRole("row")
  115 |     .filter({ hasText: "Business" })
  116 |     .count();
  117 | 
  118 |   expect(planCount).toBe(businessRows);
  119 | });
```