# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Tenantmanagement.feature.spec.js >> HRMS super Admin panel Tenant management >> verify Tenant management table content >> Example #1
- Location: .features-gen\features\Tenantmanagement.feature.spec.js:19:9

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//input[@placeholder=\'Search tenant name, code, domain, email...\']')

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
          - link "Analytics & Reports" [ref=e87] [cursor=pointer]:
            - /url: /analytics_reports
          - link "Support & Feedback" [ref=e91] [cursor=pointer]:
            - /url: /support_feedback
        - generic [ref=e97]:
          - generic [ref=e98]: Services Online
          - generic [ref=e101]: 13/13
      - generic [ref=e104]:
        - generic [ref=e105]:
          - generic [ref=e106]:
            - heading "Platform Operations Console" [level=1] [ref=e107]
            - paragraph [ref=e110]: Real-time multi-tenant infrastructure, revenue analytics, and microservices health
          - button "Refresh Telemetry" [ref=e111] [cursor=pointer]
        - generic [ref=e117]:
          - generic [ref=e118]:
            - generic [ref=e119]: Total Tenants
            - generic [ref=e126]:
              - generic [ref=e127]: "3"
              - generic [ref=e128]:
                - generic [ref=e129]: 2 Active
                - generic [ref=e133]: •
                - generic [ref=e134]: 0 Trial
          - generic [ref=e135]:
            - generic [ref=e136]: Monthly Revenue (MRR)
            - generic [ref=e141]:
              - generic [ref=e142]: $198
              - generic [ref=e143]: "Est. Annual: $2,376"
          - generic [ref=e144]:
            - generic [ref=e145]: Allocated Licenses
            - generic [ref=e153]:
              - generic [ref=e154]: "150"
              - generic [ref=e155]: Across 2 active organizations
          - generic [ref=e156]:
            - generic [ref=e157]: Database Strategy
            - generic [ref=e164]:
              - generic [ref=e165]: 3 Shared
              - generic [ref=e166]:
                - generic [ref=e167]: 0 Dedicated
                - generic [ref=e168]: • Supabase PostgreSQL 17
        - generic [ref=e169]:
          - generic [ref=e171]:
            - heading "Tenant Growth & Onboarding Trend" [level=2] [ref=e172]
            - generic [ref=e176]: Monthly Aggregation
          - generic [ref=e180]:
            - heading "Plan Distribution" [level=2] [ref=e181]
            - generic [ref=e186]: Tiers
        - generic [ref=e189]:
          - generic [ref=e190]:
            - generic [ref=e191]:
              - heading "Microservices & Infrastructure Telemetry" [level=2] [ref=e195]
              - generic [ref=e196]: HEALTHY
            - generic [ref=e197]:
              - generic [ref=e198]: Postgres (Supabase SSL)
              - generic [ref=e200]: Kafka Broker :9092
              - generic [ref=e202]: Redis Cache :6379
          - generic [ref=e204]:
            - generic [ref=e205]:
              - generic "API Gateway" [ref=e207]
              - generic [ref=e209]:
                - generic [ref=e210]: Port 3000
                - generic [ref=e211]: 16ms
            - generic [ref=e212]:
              - generic "Employee Service" [ref=e214]: Employee
              - generic [ref=e216]:
                - generic [ref=e217]: Port 3001
                - generic [ref=e218]: 16ms
            - generic [ref=e219]:
              - generic "Attendance Service" [ref=e221]: Attendance
              - generic [ref=e223]:
                - generic [ref=e224]: Port 3002
                - generic [ref=e225]: 16ms
            - generic [ref=e226]:
              - generic "Auth Service" [ref=e228]: Auth
              - generic [ref=e230]:
                - generic [ref=e231]: Port 3003
                - generic [ref=e232]: 16ms
            - generic [ref=e233]:
              - generic "Leave Service" [ref=e235]: Leave
              - generic [ref=e237]:
                - generic [ref=e238]: Port 3004
                - generic [ref=e239]: 16ms
            - generic [ref=e240]:
              - generic "Payroll Service" [ref=e242]: Payroll
              - generic [ref=e244]:
                - generic [ref=e245]: Port 3005
                - generic [ref=e246]: 16ms
            - generic [ref=e247]:
              - generic "Recruitment Service" [ref=e249]: Recruitment
              - generic [ref=e251]:
                - generic [ref=e252]: Port 3006
                - generic [ref=e253]: 16ms
            - generic [ref=e254]:
              - generic "Notification Service" [ref=e256]: Notification
              - generic [ref=e258]:
                - generic [ref=e259]: Port 3008
                - generic [ref=e260]: 16ms
            - generic [ref=e261]:
              - generic "Shift Service" [ref=e263]: Shift
              - generic [ref=e265]:
                - generic [ref=e266]: Port 3009
                - generic [ref=e267]: 15ms
            - generic [ref=e268]:
              - generic "Tenant Service" [ref=e270]: Tenant
              - generic [ref=e272]:
                - generic [ref=e273]: Port 3010
                - generic [ref=e274]: 18ms
            - generic [ref=e275]:
              - generic "Ticket Service" [ref=e277]: Ticket
              - generic [ref=e279]:
                - generic [ref=e280]: Port 3011
                - generic [ref=e281]: 15ms
            - generic [ref=e282]:
              - generic "Exit Service" [ref=e284]: Exit
              - generic [ref=e286]:
                - generic [ref=e287]: Port 3012
                - generic [ref=e288]: 16ms
            - generic [ref=e289]:
              - generic "Asset Service" [ref=e291]: Asset
              - generic [ref=e293]:
                - generic [ref=e294]: Port 3013
                - generic [ref=e295]: 13ms
```

# Test source

```ts
  1  | import {expect} from '@playwright/test'
  2  | 
  3  | export class Homepage{
  4  |     constructor(page) {
  5  |         this.page=page;
  6  |         this.tenantmanagement = page.getByText(/Tenant Management/).first()
  7  |        this.tenantmanagementheadinbg = page.getByText(/Tenant & Organization Management/).first()
  8  |        this.tenantsummaycards =page.locator("//div[@class='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4']")
  9  |        this.tenantlist  =page.locator("//div[@class='overflow-x-auto']")
  10 |        this.allstatus = page.locator("(//select[@class='px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium text-gray-700 outline-none cursor-pointer'])[1]")
  11 |        this.dbstatus = page.locator("(//select[@class='px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium text-gray-700 outline-none cursor-pointer'])[2]")
  12 |        this.searchtenant = page.locator("//input[@placeholder='Search tenant name, code, domain, email...']")
  13 |       this.cardcount = page.locator("//h3[@class='text-2xl font-bold text-gray-900 mt-1']")
  14 |       this.cardCountText = page.getByText("Total Tenants").locator("xpath=following-sibling::h3")
  15 |       this.tenantRows =page.getByRole("rowgroup").nth(1).getByRole("row");
  16 |     }
  17 | 
  18 |     async clickTenantmanagement(){
  19 |         await this.tenantmanagement.click()
  20 |     }
  21 |     async getTenantmanagementheading(){
  22 |         return await this.tenantmanagementheadinbg.textContent()
  23 |     } 
  24 |     async getTenantsummarycards(){
  25 |         return await this.tenantsummaycards.allTextContents()
  26 |     }
  27 |     async getTenantlist(){
  28 |         return await this.tenantlist.allTextContents()
  29 |     }
  30 |     async getAllstatus(){
  31 |         return await this.allstatus.allTextContents()
  32 |     }  
  33 |     async getDbstatus(){
  34 |         return await this.dbstatus.allTextContents()
  35 |     }  
  36 |     async enterSearchtenant(searchtext){
  37 |         await this.searchtenant.fill(searchtext)
  38 |     }
  39 |     async getSearchtenant(){
  40 |         return await this.searchtenant.inputValue()
> 41 |     }
     |                             ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  42 |     async selectAllstatus(status){
  43 |         await this.allstatus.selectOption({label: status})
  44 |     }
  45 |     async selectDbstatus(status){
  46 |         await this.dbstatus.selectOption({label: status})
  47 |     }
  48 | }
```