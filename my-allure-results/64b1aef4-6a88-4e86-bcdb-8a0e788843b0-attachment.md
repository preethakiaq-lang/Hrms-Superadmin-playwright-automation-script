# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Notification.feature.spec.js >> HRMS super Admin panel Notification module >> Creating new notification template >> Example #1
- Location: .features-gen\features\Notification.feature.spec.js:19:9

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//input[@placeholder=\'e.g. Employee Welcome Letter\']')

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
          - link "Notification Templates" [active] [ref=e82] [cursor=pointer]:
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
            - heading "Notification & Document Templates" [level=1] [ref=e107]
            - paragraph [ref=e111]: Configure system-wide message templates and dynamic token injections for automated communications
          - button "New Template" [ref=e112] [cursor=pointer]
        - generic [ref=e114]:
          - button "Email Templates" [ref=e115] [cursor=pointer]
          - button "SMS Templates" [ref=e119] [cursor=pointer]
        - textbox "Search templates..." [ref=e127]
        - generic [ref=e128]:
          - generic [ref=e129]:
            - generic [ref=e130]:
              - generic [ref=e131]:
                - generic [ref=e132]: Onboarding
                - generic [ref=e133]:
                  - button "Active" [ref=e134]
                  - button [ref=e138]
                  - button [ref=e141]
              - heading "Welcome & Credentials Dispatch" [level=3] [ref=e145]
              - paragraph [ref=e146]: "Subject: Welcome to {{company_name}} - Your HRMS Portal Credentials"
              - generic [ref=e147]: "Hello {{employee_name}}, Your account has been created for {{company_name}} HRMS portal. Login URL: {{login_url}} Temporary Password: {{temporary_password}} Please change your password on initial sign in."
              - generic [ref=e148]:
                - generic [ref=e149]: "{{employee_name}}"
                - generic [ref=e150]: "{{company_name}}"
                - generic [ref=e151]: "{{login_url}}"
                - generic [ref=e152]: "{{temporary_password}}"
            - generic [ref=e153]:
              - generic [ref=e154]: "Channel: EMAIL"
              - generic [ref=e155]: 12/29/2026
          - generic [ref=e156]:
            - generic [ref=e157]:
              - generic [ref=e158]:
                - generic [ref=e159]: Authentication
                - generic [ref=e160]:
                  - button "Active" [ref=e161]
                  - button [ref=e165]
                  - button [ref=e168]
              - heading "Security OTP Verification" [level=3] [ref=e172]
              - paragraph [ref=e173]: "Subject: Your HRMS Platform Verification OTP: {{otp_code}}"
              - generic [ref=e174]: "Hello {{employee_name}}, Your verification OTP is {{otp_code}}. This code is valid for 10 minutes. Do not share this code with anyone."
              - generic [ref=e175]:
                - generic [ref=e176]: "{{employee_name}}"
                - generic [ref=e177]: "{{otp_code}}"
            - generic [ref=e178]:
              - generic [ref=e179]: "Channel: EMAIL"
              - generic [ref=e180]: 12/29/2026
          - generic [ref=e181]:
            - generic [ref=e182]:
              - generic [ref=e183]:
                - generic [ref=e184]: Payroll
                - generic [ref=e185]:
                  - button "Active" [ref=e186]
                  - button [ref=e190]
                  - button [ref=e193]
              - heading "Payslip Generation Notification" [level=3] [ref=e197]
              - paragraph [ref=e198]: "Subject: Your Payslip for {{month}} {{year}} is Ready"
              - generic [ref=e199]: "Hello {{employee_name}}, Your payslip for {{month}} {{year}} is now available for download. View payslip: {{payslip_url}}"
              - generic [ref=e200]:
                - generic [ref=e201]: "{{employee_name}}"
                - generic [ref=e202]: "{{month}}"
                - generic [ref=e203]: "{{year}}"
                - generic [ref=e204]: "{{payslip_url}}"
            - generic [ref=e205]:
              - generic [ref=e206]: "Channel: EMAIL"
              - generic [ref=e207]: 12/29/2026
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
  8  |         this.notificationheading=page.locator("//h1[@class='text-lg font-bold text-slate-900 flex items-center gap-2']")
  9  |         this.notificationpagedetails=page.getByRole("heading", { level: 3 }).first()        
  10 |         this.newnotificationbutton=page.getByRole("button", { name: "New Template", exact: true })
  11 |         this.newnotificationpageheader=page.getByRole("heading", { name: "Create Notification Template", exact: true })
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
  36 |         await this.notificationbutton.click()
  37 |     }
  38 |     async verifysmstemplatebutton(){
  39 |         await this.smstemplate.click()
  40 |     }
  41 |    async newnotificationbuttonclick(){
  42 |         await this.newnotificationbutton.click()
  43 |    
  44 |    }
  45 |    async verifynotificationname(notificationname){
  46 |         await this.notificationname.fill(notificationname)
  47 |     }
  48 |     async verifycategoryname(categoryname){
  49 |         await this.categoryname.fill(categoryname)
  50 |     }   
  51 |     async verifyemailsubject(emailsubject){
  52 |         await this.emailsubject.fill(emailsubject)
  53 |     }   
  54 |     async verifymessagecontent(messagecontent){
  55 |         await this.messagecontent.fill(messagecontent)
  56 |     }   
  57 |     async verifydynamiccontent(dynamiccontent){
  58 |         await this.dynamiccontent.fill(dynamiccontent)
  59 |     }   
  60 |     async clickcreatenotificationbutton(){
  61 |         await this.createnotificationbutton.click()
> 62 |     }
     |                                 ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  63 |     async clickeditnotificationbutton(){
  64 |         await this.editnotificationbutton.click()
  65 |     }
  66 |     async clickdeletenotificationiconbutton(){
  67 |         await this.deletenotificationiconbutton.click()
  68 |     }
  69 |     async verifysmstemplate(){
  70 |         await this.smstemplate
  71 | 
  72 |     }
  73 |     async entersearchnotification(searchnotification){
  74 |         await this.searchnotification.fill(searchnotification)
  75 |     }   
  76 | 
  77 | }
```