# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Notification.feature.spec.js >> HRMS super Admin panel Notification module >> Creating new notification template >> Example #1
- Location: .features-gen\features\Notification.feature.spec.js:19:9

# Error details

```
Error: locator.fill: Test ended.
Call log:
  - waiting for locator('//input[@placeholder=\'e.g. Employee Welcome Letter\']')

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
     |                                 ^ Error: locator.fill: Test ended.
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