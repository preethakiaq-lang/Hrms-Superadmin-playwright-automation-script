# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Useroles.feature.spec.js >> HRMS super Admin panel userandroles management >> Verify user and roles management page content >> Example #1
- Location: .features-gen\features\Useroles.feature.spec.js:13:9

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('xpath=(//span[@class=\'truncate\'])[1]')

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
  2  | 
  3  | export class userrolepage{
  4  |     constructor(page) {
  5  |         this.page=page;
  6  |         this.userrolebutton=page.locator("(//span[@class='truncate'])[1]")
  7  |         this.userdirectorybutton=page.locator("(//span[@class='truncate'])[4]")
  8  |         this.userroleheader=page.locator("//h1[@class='text-lg font-bold text-slate-900 flex items-center gap-2']")
  9  |         this.summarycards=page.locator("//div[@class='grid grid-cols-1 sm:grid-cols-3 gap-3.5']")
  10 |         this.refreshbutton=page.locator("//button[@class='inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition border border-slate-200 cursor-pointer']")
  11 |         this.adduserbutton=page.locator("//button[@class='inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-red-600 hover:bg-red-700 text-white rounded-lg transition shadow-sm cursor-pointer']")
  12 |         this.adduserheader=page.locator("//h3[@class='text-sm font-bold text-slate-900']")
  13 |         this.Emailaddressfield=page.locator("//input[@placeholder='admin@platform.io']")
  14 |         this.initialpasswordfield=page.locator("//input[@placeholder='••••••••']")
  15 |         this.phonenumberfield=page.locator("//input[@placeholder='+1 (555) 000-0000']")
  16 |         this.Assignedrolefield=page.locator("//select[@class='w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 outline-none bg-white']")
  17 |         this.createuserbutton=page.locator("//button[@type='submit']")
  18 |         this.errormessage=page.getByRole("alert").filter({hasText: /Request failed/,}).first()
  19 |         this.successmessage=page.locator("//div[@class='Toastify__toast Toastify__toast-theme--light Toastify__toast--error']")
  20 | 
  21 |     }
  22 | 
  23 |     async clickuserrolebutton(){
> 24 |         await this.userrolebutton.click()
     |                                   ^ Error: locator.click: Test timeout of 30000ms exceeded.
  25 |     }
  26 |     async clickuserdirectorybutton(){
  27 |         await this.userdirectorybutton.click()
  28 |     }
  29 |     async refreshuserrolepage(){
  30 |         await this.refreshbutton.click()
  31 |     }
  32 |     async clickadduserbutton(){
  33 |         await this.adduserbutton.click()
  34 |     }
  35 |     async enteremailaddress(email){
  36 |         await this.Emailaddressfield.fill(email)
  37 |     }
  38 |     async enterinitialpassword(password){
  39 |         await this.initialpasswordfield.fill(password)
  40 |     }
  41 |     
  42 |     async enterphonenumber(phonenumber){
  43 |         await this.phonenumberfield.fill(phonenumber)
  44 |     }   
  45 | 
  46 |     async selectassignedrole(role){
  47 |         await this.Assignedrolefield.selectOption({label: role})
  48 |     }
  49 |     async clickcreateuserbutton(){
  50 |         await this.createuserbutton.click()
  51 |     }
  52 | 
  53 | 
  54 | }
```