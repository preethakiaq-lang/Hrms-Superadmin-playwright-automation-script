# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Homepage.feature.spec.js >> HRMS super Admin panel Homepage >> Verify Dashboard details and functions
- Location: .features-gen\features\Homepage.feature.spec.js:10:7

# Error details

```
Error: toBeVisible can be only used with Locator object, was called with undefined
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
          - link "Analytics & Reports" [ref=e98] [cursor=pointer]:
            - /url: /analytics_reports
          - link "Support & Feedback" [ref=e102] [cursor=pointer]:
            - /url: /support_feedback
        - generic [ref=e108]:
          - generic [ref=e109]: Services Online
          - generic [ref=e112]: 13/13
      - generic [ref=e115]:
        - generic [ref=e116]:
          - generic [ref=e117]:
            - heading "Platform Operations Console" [level=1] [ref=e118]
            - paragraph [ref=e121]: Real-time multi-tenant infrastructure, revenue analytics, and microservices health
          - button "Refresh Telemetry" [disabled] [ref=e122] [cursor=pointer]
        - generic [ref=e128]:
          - generic [ref=e129]:
            - generic [ref=e130]: Total Tenants
            - generic [ref=e137]:
              - generic [ref=e138]: ...
              - generic [ref=e139]:
                - generic [ref=e140]: 0 Active
                - generic [ref=e144]: •
                - generic [ref=e145]: 0 Trial
          - generic [ref=e146]:
            - generic [ref=e147]: Monthly Revenue (MRR)
            - generic [ref=e152]:
              - generic [ref=e153]: $...
              - generic [ref=e154]: "Est. Annual: $0"
          - generic [ref=e155]:
            - generic [ref=e156]: Allocated Licenses
            - generic [ref=e164]:
              - generic [ref=e165]: ...
              - generic [ref=e166]: Across 0 active organizations
          - generic [ref=e167]:
            - generic [ref=e168]: Database Strategy
            - generic [ref=e175]:
              - generic [ref=e176]: ...
              - generic [ref=e177]:
                - generic [ref=e178]: 0 Dedicated
                - generic [ref=e179]: • Supabase PostgreSQL 17
        - generic [ref=e180]:
          - generic [ref=e182]:
            - heading "Tenant Growth & Onboarding Trend" [level=2] [ref=e183]
            - generic [ref=e187]: Monthly Aggregation
          - generic [ref=e191]:
            - heading "Plan Distribution" [level=2] [ref=e192]
            - generic [ref=e197]: Tiers
        - generic [ref=e201]:
          - generic [ref=e202]:
            - heading "Microservices & Infrastructure Telemetry" [level=2] [ref=e206]
            - generic [ref=e207]: HEALTHY
          - generic [ref=e208]:
            - generic [ref=e209]: Postgres (Supabase SSL)
            - generic [ref=e211]: Kafka Broker :9092
            - generic [ref=e213]: Redis Cache :6379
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
  36 |   await expect(homepage.onboardingtrendsection).toHaveText(/Microservices & Infrastructure TelemetryHEALTHY Postgres/);
  37 |   console.log(await homepage.tenantgrowthsection.textContent());
  38 |   console.log(await homepage.onboardingtrendsection.textContent());
  39 | });
  40 | 
  41 | Then('user should see micosevices and  infrastucture Telemetry', async ({}) => {
  42 |   await expect(homepage.microsservicessection).toBeVisible();
  43 |   await expect(homepage.infrastucturetelemetrysection).toBeVisible();
> 44 |  // await expect(homepage.microsservicessection).toHaveText(/Microservices & Infrastructure TelemetryHEALTHY Postgres/);
     |                                                                       ^ Error: toBeVisible can be only used with Locator object, was called with undefined
  45 |  // await expect(homepage.infrastucturetelemetrysection).toHaveText(/Microservices & Infrastructure TelemetryHEALTHY Postgres/);
  46 |   console.log(await homepage.microsservicessection.textContent());
  47 |   console.log(await homepage.infrastucturetelemetrysection.textContent());
  48 | });
  49 | 
  50 |   
  51 | 
  52 | 
  53 | 
  54 | 
```