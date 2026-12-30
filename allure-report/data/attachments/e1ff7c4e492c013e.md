# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Notification.feature.spec.js >> HRMS super Admin panel Notification module >> Creating new notification template >> Example #1
- Location: .features-gen\features\Notification.feature.spec.js:19:9

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//span[text()=\'Notification Templates\']')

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
        - button "Authenticating..." [disabled] [ref=e27] [cursor=pointer]
    - generic [ref=e31]:
      - heading "Enterprise Multi-Tenant HRMS" [level=2] [ref=e32]
      - paragraph [ref=e33]: Centralized orchestration engine for tenant provisioning, multi-tenant databases, RBAC governance, and platform health.
```

# Test source

```ts
  1  | import {expect} from '@playwright/test'
  2  | import { off } from 'node:cluster';
  3  | 
  4  | export class Notificationpage{
  5  |     constructor(page) {
  6  |         this.page=page;
  7  |         this.notificationbutton = page.locator("//span[text()='Notification Templates']")
  8  |         this.notificationheading=page.locator("//h1[text()='Platform Operations Console']")
  9  |         this.notificationpagedetails=page.locator("//div[@class='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5']")
  10 |         this.newnotificationbutton=page.locator("//button[text()='New Template']")
  11 |         this.newnotificationpageheader=page.locator("//h3[text()='Create Notification Template']")   
  12 |         this.notificationtitle = page.locator("//input[@placeholder='Enter notification title']")
  13 |        
  14 |         this.createnotificationbutton = page.locator("//button[text()='Save Template']")
  15 |         this.successmessage =page.getByRole("alert").filter({hasText: /Template created successfully/,}).first()
  16 |         this.editnotificationbutton = page.locator("//button[@class='p-1 text-slate-400 hover:text-slate-700 rounded'])")
  17 |         this.editnotificationtext = page.locator("//h3[text()='Edit Notification Template']")
  18 |         this.editsuccessmessage=page.getByRole("alert").filter({hasText: /Template updated successfully/,}).first()
  19 |         this.deletenotificationiconbutton=page.locator("//button[@class='p-1 text-slate-400 hover:text-red-600 rounded'])")
  20 |     
  21 |         this.deletesucess =page.getByRole("alert").filter({hasText: /Template deleted successfully/,}).first()
  22 |        //
  23 |        this.notificationname= page.locator("//input[@placeholder='e.g. Employee Welcome Letter']")
  24 |        this.categoryname= page.locator("//input[@placeholder='e.g. Onboarding, Security, Payroll']")
  25 |        this.emailsubject= page.locator("//input[@placeholder='e.g. Welcome to {{company_name}}']")
  26 |        this.messagecontent= page.locator("//textarea[@placeholder='Type message content with dynamic variable placeholders...']")
  27 |        this.dynamiccontent= page.locator("//input[@placeholder='{{employee_name}}, {{company_name}}, {{otp_code}}']")
  28 |        //
  29 |        this.smstemplate= page.locator("//button[text()='SMS Templates']")
  30 |        this.smspagecontent= page.locator("//div[contains(@class,'flex flex-col items-center justify-center p-8 text-center bg-white rounded-xl border border-slate-200/80 shadow-xs')]")
  31 |       this.searchnotification= page.locator("//input[@placeholder='Search notification templates']")
  32 |     this.searchnotificationtable= page.locator("//h3[@class='text-sm font-bold text-slate-900 mt-2']")
  33 |     this.noemailnotification= page.locator("//h3[text()='No EMAIL Templates Configured']")
  34 |     }
  35 |     async verifynotificationbutton(){
> 36 |         await this.notificationbutton.click()
     |                                       ^ Error: locator.click: Test timeout of 30000ms exceeded.
  37 |     }
  38 |     async verifysmstemplatebutton(){
  39 |         await this.smstemplate.click()
  40 |     }
  41 |    async newnotificationbuttonclick(){
  42 |         await this.newnotificationbutton.click()
  43 |    }
  44 |    async verifynotificationname(notificationname){
  45 |         await this.notificationname.fill(notificationname)
  46 |     }
  47 |     async verifycategoryname(categoryname){
  48 |         await this.categoryname.fill(categoryname)
  49 |     }   
  50 |     async verifyemailsubject(emailsubject){
  51 |         await this.emailsubject.fill(emailsubject)
  52 |     }   
  53 |     async verifymessagecontent(messagecontent){
  54 |         await this.messagecontent.fill(messagecontent)
  55 |     }   
  56 |     async verifydynamiccontent(dynamiccontent){
  57 |         await this.dynamiccontent.fill(dynamiccontent)
  58 |     }   
  59 |     async clickcreatenotificationbutton(){
  60 |         await this.createnotificationbutton.click()
  61 |     }
  62 |     async clickeditnotificationbutton(){
  63 |         await this.editnotificationbutton.click()
  64 |     }
  65 |     async clickdeletenotificationiconbutton(){
  66 |         await this.deletenotificationiconbutton.click()
  67 |     }
  68 |     async verifysmstemplate(){
  69 |         await this.smstemplate
  70 | 
  71 |     }
  72 |     async entersearchnotification(searchnotification){
  73 |         await this.searchnotification.fill(searchnotification)
  74 |     }   
  75 | 
  76 | }
```