# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Useroles.feature.spec.js >> HRMS super Admin panel userandroles management >> Verify role management and permission directories >> Example #1
- Location: .features-gen\features\Useroles.feature.spec.js:50:9

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//button[@class=\'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-red-600 hover:bg-red-700 text-white rounded-lg transition shadow-xs cursor-pointer\']')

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
          - generic [ref=e65]:
            - button "Users & Roles" [ref=e66] [cursor=pointer]
            - generic [ref=e76]:
              - link "User Directory" [ref=e77] [cursor=pointer]:
                - /url: /users/user-directory
              - link "Role Management" [active] [ref=e84] [cursor=pointer]:
                - /url: /users/role
              - link "Permission Registry" [ref=e88] [cursor=pointer]:
                - /url: /users/permissions
          - link "Subscription & Billing" [ref=e94] [cursor=pointer]:
            - /url: /subscription_billing
          - link "Notification Templates" [ref=e100] [cursor=pointer]:
            - /url: /notification_templates
          - link "Analytics & Reports" [ref=e105] [cursor=pointer]:
            - /url: /analytics_reports
          - link "Support & Feedback" [ref=e109] [cursor=pointer]:
            - /url: /support_feedback
        - generic [ref=e115]:
          - generic [ref=e116]: Services Online
          - generic [ref=e119]: 13/13
      - generic [ref=e121]:
        - generic [ref=e122]:
          - generic [ref=e123]:
            - heading "Platform Users & RBAC Governance" [level=1] [ref=e124]
            - paragraph [ref=e130]: Administer global Super Admins, platform roles, and granular security permissions
          - generic [ref=e131]:
            - button "Refresh" [ref=e132] [cursor=pointer]
            - button "Create Platform Role" [ref=e138] [cursor=pointer]
        - generic [ref=e140]:
          - generic [ref=e142]:
            - text: Total Platform Users
            - generic [ref=e143]: "0"
          - generic [ref=e151]:
            - text: Configured Roles
            - generic [ref=e152]: "5"
          - generic [ref=e157]:
            - text: System Permissions
            - generic [ref=e158]: "32"
        - generic [ref=e164]:
          - button "User Directory (0)" [ref=e165] [cursor=pointer]
          - button "Role Management (5)" [ref=e166] [cursor=pointer]
          - button "Permission Registry (32)" [ref=e167] [cursor=pointer]
        - generic [ref=e169]:
          - generic [ref=e170]:
            - generic [ref=e171]:
              - generic [ref=e172]:
                - generic [ref=e173]: SUPER_ADMIN
                - button "Delete Role" [ref=e174]
              - paragraph [ref=e178]: Full platform root administrator with unrestricted access
              - generic [ref=e179]: 32 Permissions Attached
            - generic [ref=e180]: "Created: 12/17/2026"
          - generic [ref=e181]:
            - generic [ref=e182]:
              - generic [ref=e183]:
                - generic [ref=e184]: TENANT_OWNER
                - button "Delete Role" [ref=e185]
              - paragraph [ref=e189]: Organization / Tenant owner registered on the platform
              - generic [ref=e190]: 7 Permissions Attached
            - generic [ref=e191]: "Created: 12/17/2026"
          - generic [ref=e192]:
            - generic [ref=e193]:
              - generic [ref=e194]:
                - generic [ref=e195]: PLATFORM_ADMIN
                - button "Delete Role" [ref=e196]
              - paragraph [ref=e200]: Platform operations administrator for tenant management and billing
              - generic [ref=e201]: 22 Permissions Attached
            - generic [ref=e202]: "Created: 12/17/2026"
          - generic [ref=e203]:
            - generic [ref=e204]:
              - generic [ref=e205]:
                - generic [ref=e206]: PLATFORM_SUPPORT
                - button "Delete Role" [ref=e207]
              - paragraph [ref=e211]: Customer support specialist with read and diagnostic access
              - generic [ref=e212]: 8 Permissions Attached
            - generic [ref=e213]: "Created: 12/17/2026"
          - generic [ref=e214]:
            - generic [ref=e215]:
              - generic [ref=e216]:
                - generic [ref=e217]: BILLING_ADMIN
                - button "Delete Role" [ref=e218]
              - paragraph [ref=e222]: Finance and billing administrator for subscription management
              - generic [ref=e223]: 13 Permissions Attached
            - generic [ref=e224]: "Created: 12/17/2026"
```

# Test source

```ts
  1  | import {expect} from '@playwright/test'
  2  | 
  3  | export class userrolepage{
  4  |     constructor(page) {
  5  |         this.page=page;
  6  |         this.userrolebutton=page.locator("//span[text()='Users & Roles']")
  7  |         this.userdirectorybutton=page.locator("//span[text()='User Directory']")
  8  |         this.userroleheader=page.locator("//h1[@class='text-lg font-bold text-slate-900 flex items-center gap-2']")
  9  |         this.summarycards=page.locator("//div[@class='grid grid-cols-1 sm:grid-cols-3 gap-3.5']")
  10 |         this.refreshbutton=page.locator("//button[@class='inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition border border-slate-200 cursor-pointer']")
  11 |         this.adduserbutton=page.locator("//button[@class='inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-red-600 hover:bg-red-700 text-white rounded-lg transition shadow-sm cursor-pointer']")
  12 |         this.adduserheader=page.locator("//h3[@class='text-sm font-bold text-slate-900']")
  13 |         this.Emailaddressfield=page.locator("//input[@placeholder='admin@platform.io']")
  14 |         this.initialpasswordfield=page.locator("//input[@placeholder='••••••••']")
  15 |         this.phonenumberfield=page.locator("//input[@placeholder='+1 (555) 000-0000']")
  16 |         this.Assignedrolefield=page.locator("//select[@class='w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 outline-none bg-white']")
  17 |         this.createuserbutton=page.locator("//button[@type='submit']");
  18 |         this.errormessage=page.getByRole("alert").filter({hasText: /Request failed/,}).first()
  19 |         this.successmessage=page.locator("//h3[@class='text-sm font-bold text-slate-900']")
  20 | //
  21 |        this.rolemanagementbutton=page.locator("//span[text()='Role Management']")
  22 |        this.createuserrolebutton=page.locator("//button[@class='inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-red-600 hover:bg-red-700 text-white rounded-lg transition shadow-xs cursor-pointer']")
  23 |        this.createroleheheader=page.locator("//h3[@class='text-sm font-bold text-slate-900']")
  24 |        this.rolenamefield=page.locator("//input[@placeholder='e.g. BILLING_ADMIN']")
  25 |     this.roledescriptionfield=page.locator("//input[@placeholder='Describe scope of authority']")
  26 |     this.createbutton=page.locator("//button[@type='submit']")
  27 |      this.permissionmanagementbutton=page.locator("//button[@class='px-3 py-1.5 text-xs font-medium rounded-lg transition cursor-pointer bg-red-50 text-red-700 border border-red-200 font-semibold']")
  28 | this.permissionpagecontent=page.locator("//h3[@class='text-sm font-bold text-slate-800 mb-1']")
  29 |     }
  30 | 
  31 | 
  32 |     async clickuserrolebutton(){
  33 |         await this.userrolebutton.click()
  34 |     }
  35 |     async clickuserdirectorybutton(){
  36 |         await this.userdirectorybutton.click()
  37 |     }
  38 |     async refreshuserrolepage(){
  39 |         await this.refreshbutton.click()
  40 |     }
  41 |     async clickadduserbutton(){
  42 |         await this.adduserbutton.click()
  43 |     }
  44 |     async enteremailaddress(email){
  45 |         await this.Emailaddressfield.fill(email)
  46 |     }
  47 |     async enterinitialpassword(password){
  48 |         await this.initialpasswordfield.fill(password)
  49 |     }
  50 |     
  51 |     async enterphonenumber(phonenumber){
  52 |         await this.phonenumberfield.fill(phonenumber)
  53 |     }   
  54 | 
  55 |     async selectassignedrole(role){
  56 |         await this.Assignedrolefield.selectOption({label: role})
  57 |     }
  58 |     async verifycreateuserbutton(){
  59 |         await this.createuserbutton.click()
  60 |     }
  61 |     async clickrolemanagementbutton(){
  62 |         await this.rolemanagementbutton.click()
  63 |     }
  64 |     async clickcreateuserrolebutton(){
> 65 |         await this.createuserrolebutton.click()
     |                                         ^ Error: locator.click: Test timeout of 30000ms exceeded.
  66 |     }
  67 |     async enterrolename(rolename){
  68 |         await this.rolenamefield.fill(rolename)
  69 |     }   
  70 |     async enterroledescription(roledescription){
  71 |         await this.roledescriptionfield.fill(roledescription)
  72 |     }
  73 |     async clickcreatebutton(){
  74 |         await this.createbutton.click()
  75 |     }
  76 |     async clickpermissionmanagementbutton(){
  77 |         await this.permissionmanagementbutton.click()
  78 |     }
  79 | 
  80 | 
  81 | }
```