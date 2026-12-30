# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Analyticsandreports.feature.spec.js >> HRMS super Admin panel Notification module >> Verify Platform Analytics page heading
- Location: .features-gen\features\Analyticsandreports.feature.spec.js:11:7

# Error details

```
Test timeout of 60000ms exceeded while running "beforeEach" hook.
```

```
Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'Analytics & Reports', exact: true })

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
            - button [ref=e19]
        - generic [ref=e24] [cursor=pointer]:
          - checkbox "Remember session" [ref=e25]
          - generic [ref=e26]: Remember session
        - button "Sign In to Platform Console" [ref=e27] [cursor=pointer]
    - generic [ref=e29]:
      - heading "Enterprise Multi-Tenant HRMS" [level=2] [ref=e30]
      - paragraph [ref=e31]: Centralized orchestration engine for tenant provisioning, multi-tenant databases, RBAC governance, and platform health.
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
  10 |        this.totalorganizations=page.getByText("Total Organizations", { exact: true }).locator("xpath=following-sibling::*[1]")
  11 |        this.totalallocatedlicenses=page.getByText("Allocated Licenses", { exact: true }).locator("xpath=following-sibling::*[1]")
  12 |        this.monthlyrevenue=page.locator("(//div[@class='text-xl font-bold text-slate-900 mt-1'])[3]")
  13 |        this.microserviceshealth=page.locator("(//div[@class='text-xl font-bold text-slate-900 mt-1'])[4]")
  14 |        this.tenanttelemetry=page.locator("//h2[text()='Tenant Provisioning & Telemetry Log']")
  15 | this.telemetrycontent =page.locator("//div[contains(@class,'flex flex-col items-center justify-center p-8 text-center bg-white rounded-xl border border-slate-200/80 shadow-xs')]")
  16 | this.refreshbutton = page.getByRole("button", { name: "Refresh Reports", exact: true })
  17 |       // this.telemetrytable=page.getByRole("table")
  18 |       this.telemetrytable=page.getByRole("table").locator("tbody tr td:nth-child(5)")
  19 |       this.telemtrytable2=page.getByRole("table").locator("tbody tr td:nth-child(3)")
  20 |        this.subscriptionplanheading=page.getByRole("heading", { name: "Subscription Plan Breakdown Report", level: 2 })
  21 |        this.notenantmessage=page.getByRole("heading", { name: "No Tenants Provisioned", level: 3 })
  22 |     }
  23 |    
  24 |     async verifyanalyticspage(){
> 25 |         await this.analyticspage.click()    
     |                                  ^ Error: locator.click: Test timeout of 60000ms exceeded.
  26 | 
  27 |     }
  28 |    async refreshbuttonclick(){
  29 |         await this.refreshbutton.click()
  30 |     }
  31 |    async getSubscriptionPlanBreakdownText(){
  32 |         return this.subscriptionplanheading.evaluate((heading) => {
  33 |             let element = heading;
  34 |             for (let depth = 0; element && depth < 8; depth++, element = element.parentElement) {
  35 |                 const text = element.textContent || "";
  36 |                 if (text.includes("Professional") && text.includes("Business")) {
  37 |                     return text;
  38 |                 }
  39 |             }
  40 |             return "";
  41 |         });
  42 |    }
  43 | }
```