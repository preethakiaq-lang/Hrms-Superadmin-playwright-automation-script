# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Homepage.feature.spec.js >> HRMS super Admin panel Homepage >> Verify Dashboard details and functions
- Location: .features-gen\features\Homepage.feature.spec.js:10:7

# Error details

```
Error: toHaveText can be only used with Locator object, was called with undefined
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
        - generic [ref=e200]:
          - generic [ref=e201]:
            - generic [ref=e202]:
              - heading "Microservices & Infrastructure Telemetry" [level=2] [ref=e206]
              - generic [ref=e207]: HEALTHY
            - generic [ref=e208]:
              - generic [ref=e209]: Postgres (Supabase SSL)
              - generic [ref=e211]: Kafka Broker :9092
              - generic [ref=e213]: Redis Cache :6379
          - generic [ref=e215]:
            - generic [ref=e216]:
              - generic "API Gateway" [ref=e218]
              - generic [ref=e220]:
                - generic [ref=e221]: Port 3000
                - generic [ref=e222]: 17ms
            - generic [ref=e223]:
              - generic "Employee Service" [ref=e225]: Employee
              - generic [ref=e227]:
                - generic [ref=e228]: Port 3001
                - generic [ref=e229]: 17ms
            - generic [ref=e230]:
              - generic "Attendance Service" [ref=e232]: Attendance
              - generic [ref=e234]:
                - generic [ref=e235]: Port 3002
                - generic [ref=e236]: 16ms
            - generic [ref=e237]:
              - generic "Auth Service" [ref=e239]: Auth
              - generic [ref=e241]:
                - generic [ref=e242]: Port 3003
                - generic [ref=e243]: 17ms
            - generic [ref=e244]:
              - generic "Leave Service" [ref=e246]: Leave
              - generic [ref=e248]:
                - generic [ref=e249]: Port 3004
                - generic [ref=e250]: 18ms
            - generic [ref=e251]:
              - generic "Payroll Service" [ref=e253]: Payroll
              - generic [ref=e255]:
                - generic [ref=e256]: Port 3005
                - generic [ref=e257]: 18ms
            - generic [ref=e258]:
              - generic "Recruitment Service" [ref=e260]: Recruitment
              - generic [ref=e262]:
                - generic [ref=e263]: Port 3006
                - generic [ref=e264]: 22ms
            - generic [ref=e265]:
              - generic "Notification Service" [ref=e267]: Notification
              - generic [ref=e269]:
                - generic [ref=e270]: Port 3008
                - generic [ref=e271]: 23ms
            - generic [ref=e272]:
              - generic "Shift Service" [ref=e274]: Shift
              - generic [ref=e276]:
                - generic [ref=e277]: Port 3009
                - generic [ref=e278]: 22ms
            - generic [ref=e279]:
              - generic "Tenant Service" [ref=e281]: Tenant
              - generic [ref=e283]:
                - generic [ref=e284]: Port 3010
                - generic [ref=e285]: 24ms
            - generic [ref=e286]:
              - generic "Ticket Service" [ref=e288]: Ticket
              - generic [ref=e290]:
                - generic [ref=e291]: Port 3011
                - generic [ref=e292]: 20ms
            - generic [ref=e293]:
              - generic "Exit Service" [ref=e295]: Exit
              - generic [ref=e297]:
                - generic [ref=e298]: Port 3012
                - generic [ref=e299]: 24ms
            - generic [ref=e300]:
              - generic "Asset Service" [ref=e302]: Asset
              - generic [ref=e304]:
                - generic [ref=e305]: Port 3013
                - generic [ref=e306]: 17ms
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
  42 |   await expect(homepage.microsservicessection).toHaveText(/Microservices & Infrastructure TelemetryHEALTHY Postgres/);
  43 |   await expect(homepage.infrastucturetelemetrysection).toHaveText(/Microservices & Infrastructure TelemetryHEALTHY Postgres/);
> 44 |   console.log(await homepage.microsservicessection.textContent());
     |                                                                       ^ Error: toHaveText can be only used with Locator object, was called with undefined
  45 |   console.log(await homepage.infrastucturetelemetrysection.textContent());
  46 | });
  47 | 
  48 |   
  49 | 
  50 | 
  51 | 
  52 | 
```