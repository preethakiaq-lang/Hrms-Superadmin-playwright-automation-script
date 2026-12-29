# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Subscription.feature.spec.js >> HRMS super Admin panel userandroles management >> verify subscription page content edit option >> Example #1
- Location: .features-gen\features\Subscription.feature.spec.js:42:9

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('xpath=(//button[@class=\'p-1 text-slate-400 hover:text-slate-700 rounded\'])[1]')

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
              - generic [ref=e127]: "5"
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
              - generic [ref=e154]: "210"
              - generic [ref=e155]: Across 2 active organizations
          - generic [ref=e156]:
            - generic [ref=e157]: Database Strategy
            - generic [ref=e164]:
              - generic [ref=e165]: 4 Shared
              - generic [ref=e166]:
                - generic [ref=e167]: 1 Dedicated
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
                - generic [ref=e211]: 15ms
            - generic [ref=e212]:
              - generic "Employee Service" [ref=e214]: Employee
              - generic [ref=e216]:
                - generic [ref=e217]: Port 3001
                - generic [ref=e218]: 18ms
            - generic [ref=e219]:
              - generic "Attendance Service" [ref=e221]: Attendance
              - generic [ref=e223]:
                - generic [ref=e224]: Port 3002
                - generic [ref=e225]: 15ms
            - generic [ref=e226]:
              - generic "Auth Service" [ref=e228]: Auth
              - generic [ref=e230]:
                - generic [ref=e231]: Port 3003
                - generic [ref=e232]: 17ms
            - generic [ref=e233]:
              - generic "Leave Service" [ref=e235]: Leave
              - generic [ref=e237]:
                - generic [ref=e238]: Port 3004
                - generic [ref=e239]: 17ms
            - generic [ref=e240]:
              - generic "Payroll Service" [ref=e242]: Payroll
              - generic [ref=e244]:
                - generic [ref=e245]: Port 3005
                - generic [ref=e246]: 24ms
            - generic [ref=e247]:
              - generic "Recruitment Service" [ref=e249]: Recruitment
              - generic [ref=e251]:
                - generic [ref=e252]: Port 3006
                - generic [ref=e253]: 24ms
            - generic [ref=e254]:
              - generic "Notification Service" [ref=e256]: Notification
              - generic [ref=e258]:
                - generic [ref=e259]: Port 3008
                - generic [ref=e260]: 24ms
            - generic [ref=e261]:
              - generic "Shift Service" [ref=e263]: Shift
              - generic [ref=e265]:
                - generic [ref=e266]: Port 3009
                - generic [ref=e267]: 22ms
            - generic [ref=e268]:
              - generic "Tenant Service" [ref=e270]: Tenant
              - generic [ref=e272]:
                - generic [ref=e273]: Port 3010
                - generic [ref=e274]: 26ms
            - generic [ref=e275]:
              - generic "Ticket Service" [ref=e277]: Ticket
              - generic [ref=e279]:
                - generic [ref=e280]: Port 3011
                - generic [ref=e281]: 23ms
            - generic [ref=e282]:
              - generic "Exit Service" [ref=e284]: Exit
              - generic [ref=e286]:
                - generic [ref=e287]: Port 3012
                - generic [ref=e288]: 21ms
            - generic [ref=e289]:
              - generic "Asset Service" [ref=e291]: Asset
              - generic [ref=e293]:
                - generic [ref=e294]: Port 3013
                - generic [ref=e295]: 21ms
```

# Test source

```ts
  1   | import {expect} from '@playwright/test'
  2   | import { off } from 'node:cluster';
  3   | 
  4   | export class Subscriptionpage{
  5   |     constructor(page) {
  6   |         this.page=page;
  7   |         this.subscriptionbilling = page.locator("//span[text()='Subscription & Billing']")
  8   |         this.subscriptionheading=page.locator("//h1[text()=' Subscription & Plan Management']")
  9   |        //this.subscriptionpagedetails = page.getByText(
  10  |   //'Configure subscription tiers, manage real-time billing transactions, and inspect platform telemetry',
  11  |  // { exact: true }
  12  | //);
  13  |         
  14  |         this.subscriptionpagedetails=page.locator("//div[@class='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4']")
  15  |         this.refreshbutton = page.locator("//button[text()=' Refresh']")
  16  |         this.newsubscriptionplan=page.locator("//button[text()=' New Subscription Plan']")
  17  |         this.newsubsciptionpageheader=page.locator("//h3[text()='Create Subscription Plan']")
  18  |         this.plancode = page.locator("//input[@placeholder='e.g. ENTERPRISE_PLUS']")
  19  |         this.displayname=page.locator("//input[@placeholder='e.g. Enterprise Plus Tier']")
  20  |         this.monthlypice= page.locator("//input[@type='number']")
  21  |         this.currency=page.locator("(//input[@type='text'])[5]")
  22  |         this.createplan=page.locator("//button[text()='Create Plan']")
  23  |         this.successmessage =page.getByRole("alert").filter({hasText: /Subscription plan created successfully/,}).first()
  24  |         this.editplan = page.locator("(//button[@class='p-1 text-slate-400 hover:text-slate-700 rounded'])[1]")
  25  |         this.editplantext = page.locator("//h3[text()='Edit Subscription Plan']")
  26  |         this.savechanges = page.locator("//button[text()='Save Changes']")
  27  |         this.editsuccessmessage=page.getByRole("alert").filter({hasText: /Plan updated successfully/,}).first()
  28  |         this.deleteiconbutton=page.locator("(//button[@title='Delete Plan'])[1]")
  29  |         this.deleteconfirmbutton=page.locator("//button[text()='Delete']")
  30  |         this.cancelbutton=page.locator("//button[text()='Cancel']")
  31  |         this.editheading= page.locator("//h3[text()='Edit Subscription Plan']")
  32  |         this.deletesucess =page.getByRole("alert").filter({hasText: /Plan deleted successfullyy/,}).first()
  33  |        //
  34  |        this.billingtab = page.getByRole('button', { name: 'Billing & MRR Overview' });
  35  |        this.transactionstab = page.getByRole('button', { name: 'Transactions & Invoices' });
  36  |  
  37  |     // Billing & MRR tab
  38  |      this.revenueheading = page.getByText('Platform Recurring Revenue Telemetry');
  39  |      this.gatewaysync = page.getByText('Live Gateway Sync');
  40  |      this.billingcardmrr = page.getByText('MRR').locator('xpath=following-sibling::h3');
  41  |      this.billingcardarr = page.getByText('ARR').locator('xpath=following-sibling::h3');
  42  |      this.billingcardpaymentsuccessrate = page.getByText('Payment Success Rate').locator('xpath=following-sibling::h3');
  43  |      this.billingcardtotaltransactions = page.getByText('Total Transactions').locator('xpath=following-sibling::h3');
  44  |      this.billingcardrefundedtransactions = page.getByText('Refunded Transactions').locator('xpath=following-sibling::h3');
  45  |      this.billingcardfailedtransactions = page.getByText('Failed Transactions').locator('xpath=following-sibling::h3');
  46  |      this.billingcardtotalrevenue = page.getByText('Total Revenue').locator('xpath=following-sibling::h3');
  47  |      this.billingcardtotalrefunds = page.getByText('Total Refunds').locator('xpath=following-sibling::h3');
  48  |      this.billingcardtotalfailed = page.getByText('Total Failed').locator('xpath=following-sibling::h3');
  49  |      this.billingcardtotalgateways = page.getByText('Total Gateways').locator('xpath=following-sibling::h3');
  50  |     
  51  |  
  52  |     // Transactions tab
  53  |     this.transactionheading = page.getByText('Platform Transaction History');
  54  |     this.searchinvoice = page.getByPlaceholder(/Search invoice/i);
  55  |     this.statusfilter = page.locator('select').filter({ hasText: 'All Statuses' });
  56  |     this.gatewayfilter = page.locator('select').filter({ hasText: 'All Gateways' });
  57  |     this.notransactions = page.getByText('No transactions recorded yet'); 
  58  |     this.pagecontent = page.locator('//div[@class=\'py-12 text-center rounded-xl bg-slate-50/50 border border-dashed border-slate-200\']'); // Locator for the entire page content
  59  |     
  60  |     }  
  61  | 
  62  |     async verifysubscriptionbilling(){
  63  |         await this.subscriptionbilling.click()
  64  |     }
  65  | 
  66  | async refreshsubscriptionpage(){
  67  |     await this.refreshbutton.click()    
  68  | }
  69  | async clicknewsubscriptionplan(){
  70  |     await this.newsubscriptionplan.click()
  71  | }
  72  | async entersubscriptionplancode(plancode){
  73  |     await this.plancode.fill(plancode)
  74  | }
  75  | async entersubscriptiondisplayname(displayname){
  76  |     await this.displayname.fill(displayname)        
  77  | }
  78  | async entersubscriptionmonthlyprice(monthlyprice){
  79  |     await this.monthlypice.fill(monthlyprice)   
  80  | }
  81  | async entersubscriptioncurrency(currency){
  82  |     await this.currency.fill(currency)         
  83  | }
  84  | async clickcreateplanbutton(){
  85  |     await this.createplan.click()   
  86  | }
  87  | async clickeditplanbutton(){
> 88  |     await this.editplan.click()   
      |                         ^ Error: locator.click: Test timeout of 30000ms exceeded.
  89  | }
  90  | async clicksavechangesbutton(){
  91  |     await this.savechanges.click()   
  92  | }
  93  | async clickdeleteplanbutton(){
  94  |     await this.deleteiconbutton.click()   
  95  | }
  96  | async clickdeleteconfirmbutton(){
  97  |     await this.deleteconfirmbutton.click()
  98  | }
  99  | async clickcancelbutton(){
  100 |     await this.cancelbutton.click()
  101 | }
  102 | async deletesubscriptionplan(){
  103 |     await this.deleteiconbutton.click()
  104 | 
  105 | 
  106 | }
  107 | 
  108 |   async clickbillingtab() {
  109 |     await this.billingtab.click();
  110 |   }
  111 |  
  112 |   async clicktransactionstab() {
  113 |     await this.transactionstab.click();
  114 |   }
  115 |  
  116 |   async entersearchinvoice(text) {
  117 |     await this.searchinvoice.fill(text);
  118 |   }
  119 |  
  120 |   async selectstatusfilter(label) {
  121 |     await this.statusfilter.selectOption({ label });
  122 |   }
  123 |  
  124 |   async selectgatewayfilter(label) {
  125 |     await this.gatewayfilter.selectOption({ label });
  126 |   }
  127 | 
  128 | }
```