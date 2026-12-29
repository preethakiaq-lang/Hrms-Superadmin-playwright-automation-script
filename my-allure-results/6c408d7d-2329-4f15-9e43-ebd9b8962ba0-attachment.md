# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Analyticsandreports.feature.spec.js >> HRMS super Admin panel Notification module >> Verify Refresh Reports button
- Location: .features-gen\features\Analyticsandreports.feature.spec.js:32:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//button[text()=\'Refresh Reports\']')

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - region "Notifications Alt+T"
  - generic [ref=e3]:
    - navigation [ref=e4]:
      - generic [ref=e5]:
        - generic [ref=e6]:
          - button "Toggle Sidebar" [ref=e7] [cursor=pointer]
          - generic [ref=e9]:
            - generic [ref=e10]: HRMS
            - generic [ref=e11]: Platform Super Admin
        - textbox "Search tenants, subscriptions, modules..." [ref=e16]
        - generic [ref=e17]:
          - generic [ref=e18]: Cluster Healthy
          - button "Notifications" [ref=e21] [cursor=pointer]
          - button "S superadmin@hrms.com Root Administrator" [ref=e26] [cursor=pointer]:
            - generic [ref=e27]: S
            - generic [ref=e28]:
              - generic [ref=e29]: superadmin@hrms.com
              - generic [ref=e30]: Root Administrator
    - generic [ref=e33]:
      - complementary [ref=e35]:
        - generic [ref=e36]:
          - generic [ref=e42]:
            - generic [ref=e43]: Super Admin
            - generic [ref=e44]: Platform Console
          - textbox "Search navigation..." [ref=e50]
        - generic [ref=e51]:
          - link "Global Dashboard" [ref=e52] [cursor=pointer]:
            - /url: /dashboard
          - link "Tenant Management" [ref=e59] [cursor=pointer]:
            - /url: /tenant
          - button "Users & Roles" [ref=e66] [cursor=pointer]
          - link "Subscription & Billing" [ref=e76] [cursor=pointer]:
            - /url: /subscription_billing
          - link "Notification Templates" [ref=e82] [cursor=pointer]:
            - /url: /notification_templates
          - link "Analytics & Reports" [active] [ref=e87] [cursor=pointer]:
            - /url: /analytics_reports
          - link "Support & Feedback" [ref=e91] [cursor=pointer]:
            - /url: /support_feedback
        - generic [ref=e97]:
          - generic [ref=e98]: Services Online
          - generic [ref=e101]: 13/13
      - generic [ref=e103]:
        - generic [ref=e104]:
          - generic [ref=e105]:
            - heading "Platform Analytics & Operational Reports" [level=1] [ref=e106]
            - paragraph [ref=e109]: Real telemetry reports derived from multi-tenant databases and microservice telemetry
          - button "Refresh Reports" [ref=e110] [cursor=pointer]
        - generic [ref=e116]:
          - generic [ref=e118]:
            - text: Total Organizations
            - generic [ref=e119]: "5"
            - generic [ref=e120]: 2 Active Organizations
          - generic [ref=e127]:
            - text: Allocated Licenses
            - generic [ref=e128]: "210"
            - generic [ref=e129]: Total platform users
          - generic [ref=e137]:
            - text: Monthly Revenue (MRR)
            - generic [ref=e138]: $198
            - generic [ref=e139]: Live calculation
          - generic [ref=e144]:
            - text: Microservices Health
            - generic [ref=e145]: 13/13
            - generic [ref=e146]: All Services Operational
        - generic [ref=e151]:
          - heading "Subscription Plan Breakdown Report" [level=2] [ref=e152]
          - generic [ref=e157]:
            - generic [ref=e158]:
              - generic [ref=e159]:
                - generic [ref=e160]: Professional
                - generic [ref=e161]: Subscribed Tenants
              - generic [ref=e162]: "4"
            - generic [ref=e163]:
              - generic [ref=e164]:
                - generic [ref=e165]: Business
                - generic [ref=e166]: Subscribed Tenants
              - generic [ref=e167]: "1"
        - generic [ref=e168]:
          - generic [ref=e169]:
            - heading "Tenant Provisioning & Telemetry Log" [level=2] [ref=e170]
            - generic [ref=e174]: Latest Active Records
          - table [ref=e176]:
            - rowgroup [ref=e177]:
              - row [ref=e178]:
                - columnheader "Organization" [ref=e179]
                - columnheader "Tenant Code" [ref=e180]
                - columnheader "Plan Tier" [ref=e181]
                - columnheader "Database Model" [ref=e182]
                - columnheader "Licenses" [ref=e183]
                - columnheader "Status" [ref=e184]
            - rowgroup [ref=e185]:
              - row [ref=e186]:
                - cell "Test Tenant" [ref=e187]
                - cell "TT002" [ref=e188]
                - cell "Professional" [ref=e189]
                - cell "SHARED" [ref=e190]
                - cell "10" [ref=e191]
                - cell "Inactive" [ref=e192]
              - row [ref=e193]:
                - cell "zczvczxv" [ref=e194]
                - cell "XVCXV" [ref=e195]
                - cell "Professional" [ref=e196]
                - cell "DEDICATED" [ref=e197]
                - cell "50" [ref=e198]
                - cell "Active" [ref=e199]
              - row [ref=e200]:
                - cell "company" [ref=e201]
                - cell "12345" [ref=e202]
                - cell "Business" [ref=e203]
                - cell "SHARED" [ref=e204]
                - cell "50" [ref=e205]
                - cell "Inactive" [ref=e206]
              - row [ref=e207]:
                - cell "Test 1" [ref=e208]
                - cell "TEST10002" [ref=e209]
                - cell "Professional" [ref=e210]
                - cell "SHARED" [ref=e211]
                - cell "50" [ref=e212]
                - cell "Inactive" [ref=e213]
              - row [ref=e214]:
                - cell "Test Tech" [ref=e215]
                - cell "TESTTECH0001" [ref=e216]
                - cell "Professional" [ref=e217]
                - cell "SHARED" [ref=e218]
                - cell "50" [ref=e219]
                - cell "Active" [ref=e220]
```

# Test source

```ts
  1  | import {expect} from '@playwright/test'
  2  | import { off } from 'node:cluster';
  3  | 
  4  | export class Analyticspage{
  5  |     constructor(page) {
  6  |         this.page=page;
  7  |        this.analyticspage=page.getByRole("link", { name: "Analytics & Reports", exact: true })
  8  |        this.analyticspagecontent=page.locator("//div[@class='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5']")
  9  |        this.analyticspageheader=page.getByRole("heading", { name: "Platform Analytics & Operational Reports", level: 1 })
  10 |        this.totalorganizations=page.locator("(//div[@class='text-xl font-bold text-slate-900 mt-1'])[1]")
  11 |        this.totalallocatedlicenses=page.locator("(//div[@class='text-xl font-bold text-slate-900 mt-1'])[2]")
  12 |        this.monthlyrevenue=page.locator("(//div[@class='text-xl font-bold text-slate-900 mt-1'])[3]")
  13 |        this.microserviceshealth=page.locator("(//div[@class='text-xl font-bold text-slate-900 mt-1'])[4]")
  14 |        this.tenanttelemetry=page.locator("//h2[text()='Tenant Provisioning & Telemetry Log']")
  15 | this.telemetrycontent =page.locator("//div[contains(@class,'flex flex-col items-center justify-center p-8 text-center bg-white rounded-xl border border-slate-200/80 shadow-xs')]")
  16 | this.refreshbutton = page.locator("//button[text()='Refresh Reports']")
  17 |     }
  18 |    
  19 |     async verifyanalyticspage(){
  20 |         await this.analyticspage.click()    
  21 | 
  22 |     }
  23 |    async refreshbuttonclick(){
  24 |         await this.refreshbutton.click()
  25 |     }
  26 | }
     |                              ^ Error: locator.click: Test timeout of 30000ms exceeded.
```