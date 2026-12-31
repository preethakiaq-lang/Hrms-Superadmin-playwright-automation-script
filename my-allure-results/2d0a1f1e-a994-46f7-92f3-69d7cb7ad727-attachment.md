# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Tenantmanagement.feature.spec.js >> HRMS super Admin panel Tenant management >> Verify Tenant management page content
- Location: .features-gen\features\Tenantmanagement.feature.spec.js:11:7

# Error details

```
Test timeout of 60000ms exceeded while running "beforeEach" hook.
```

```
Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for getByText(/Tenant Management/).first()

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
  1   | import {expect} from '@playwright/test'
  2   | import { off } from 'node:cluster';
  3   | 
  4   | export class Homepage{
  5   |     constructor(page) {
  6   |         this.page=page;
  7   |         this.tenantmanagement = page.getByText(/Tenant Management/).first()
  8   |        this.tenantmanagementheadinbg = page.getByText(/Tenant & Organization Management/).first()
  9   |        this.tenantsummaycards =page.locator("//div[@class='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4']")
  10  |        this.tenantlist  =page.locator("//div[@class='overflow-x-auto']")
  11  |        this.allstatus = page.locator("(//select[@class='px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium text-gray-700 outline-none cursor-pointer'])[1]")
  12  |        this.dbstatus = page.locator("(//select[@class='px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium text-gray-700 outline-none cursor-pointer'])[2]")
  13  |        this.searchtenant = page.locator("//input[@placeholder='Search tenant name, code, domain, email...']")
  14  |       this.cardcount = page.locator("//h3[@class='text-2xl font-bold text-gray-900 mt-1']")
  15  |       this.cardCountText = page.getByText("Total Tenants").locator("xpath=following-sibling::h3")
  16  |       this.tenantRows =page.getByRole("rowgroup").nth(1).getByRole("row");
  17  |       //
  18  |       
  19  |       this.newtenant = page.getByText(/Add New Tenant/).first()
  20  |       this.alertmessage = page.locator("//div[@role='alert']")
  21  |       this.tenantname = page.locator("//input[@name='companyName']")
  22  |       this.tenantcode = page.locator("//input[@name='tenantCode']")
  23  |       this.tenantdomain = page.locator("//input[@name='domain']")
  24  |       this.industrytype = page.locator("//select[@name='industry']")
  25  |       this.countrytype = page.locator("//select[@name='country']")
  26  |       this.nextstepbutton = page.getByRole("button", { name: "Next Step", exact: true,});
  27  |       this.tickgreencolourchange = page.locator("//*[(@class='lucide lucide-check w-4 h-4')]")
  28  |       this.errormessage = page.getByRole("alert").filter({hasText: /Please fill in/,}).first()
  29  |       this.passworderror = page.getByRole("alert").filter({hasText: /Password must be at least 6 characters/,}).first()
  30  |       //
  31  |       this.officialmail = page.locator("//input[@type='email']")
  32  |       this.officialcontact = page.locator("//input[@type='tel']")
  33  |       this.currencytype = page.locator("//select[@name='currency']")
  34  |       this.timezone = page.locator("//select[@name='timeZone']")
  35  |       
  36  |       this.adminStepHeading = page.getByRole("heading", {name: "3. Initial Tenant Administrator Setup",
  37  | });
  38  | 
  39  | //
  40  | this.tenantmail= page.locator("//input[@value='vxvxfb@gmail.com']")
  41  | this.adminpassword = page.locator("//input[@name='password']")
  42  | this.subscriptionDbStepHeading = page.getByRole("heading", {name: "4. Multi-Tenant Database Strategy & Subscription",
  43  | });
  44  | //
  45  | this.databasestrategy = page.locator("//div[@class='p-4 rounded-xl border-2 transition-all cursor-pointer border-black bg-gray-50/70 ring-2 ring-black/5']")
  46  | this.subcriptionplan = page.locator("//select[@name='plan']")
  47  | this.billingcycle = page.locator("//select[@name='billingCycle']")
  48  | this.employeelicense = page.locator("//input[@type='number']")
  49  | this.modulesfeatures =page.getByRole("button", { name: "Recruitment", exact: true,})
  50  | this.provisiontenantbutton = page.getByRole("button", { name: "Provision Tenant", exact: true,});
  51  | this.successtoastmessage = page.locator("//div[@class='Toastify__toast Toastify__toast-theme--light Toastify__toast--error']")
  52  | this.editiconbutton= page.locator("(//button[@title='View Details'])[1]")
  53  | this.edittenantdetails=page.locator("//div[@class='grid grid-cols-2 gap-3 text-xs']")
  54  | this.activatebutton=page.locator("(//button[@title='Activate Tenant'])[1]")
  55  | this.deletebutton=page.locator("(//button[@title='Archive Tenant'])[1]")
  56  | 
  57  | this.deletesucess =page.getByRole("alert").filter({hasText: /archieved successfully/,}).first()
  58  | this.closebutton =page.getByRole("button", { name: "Close", exact: true,});
  59  |     }
  60  | 
  61  |     async clickTenantmanagement(){
> 62  |         await this.tenantmanagement.click()
      |                                     ^ Error: locator.click: Test timeout of 60000ms exceeded.
  63  |     }
  64  |     async getTenantmanagementheading(){
  65  |         return await this.tenantmanagementheadinbg.textContent()
  66  |     } 
  67  |     async getTenantsummarycards(){
  68  |         return await this.tenantsummaycards.allTextContents()
  69  |     }
  70  |     async getTenantlist(){
  71  |         return await this.tenantlist.allTextContents()
  72  |     }
  73  |     async getAllstatus(){
  74  |         return await this.allstatus.allTextContents()
  75  |     }  
  76  |     async getDbstatus(){
  77  |         return await this.dbstatus.allTextContents()
  78  |     }  
  79  |     async enterSearchtenant(searchtext){
  80  |         await this.searchtenant.fill(searchtext)
  81  |     }
  82  |     async getSearchtenant(){
  83  |         return await this.searchtenant.inputValue()
  84  |     }
  85  |     async selectAllstatus(status){
  86  |         await this.allstatus.selectOption({label: status})
  87  |     }
  88  |     async selectDbstatus(status){
  89  |         await this.dbstatus.selectOption({label: status})
  90  |     }
  91  | 
  92  |     async clickNewtenant(){
  93  |         await this.newtenant.click()
  94  |     }   
  95  | 
  96  |     async enterTenantname(tenantname){
  97  |         await this.tenantname.fill(tenantname)
  98  |     }      
  99  | 
  100 |     async enterTenantcode(tenantcode){
  101 |         await this.tenantcode.fill(tenantcode)
  102 |     }
  103 |     async enterTenantdomain(tenantdomain){
  104 |         await this.tenantdomain.fill(tenantdomain)
  105 |     }
  106 |     async selectIndustrytype(industrytype){
  107 |         await this.industrytype.selectOption({label: industrytype})
  108 |     }
  109 |     async selectCountrytype(countrytype){
  110 |         await this.countrytype.selectOption({label: countrytype})
  111 |     }   
  112 |     async clickNextstepbutton(){
  113 |         await this.nextstepbutton.click()
  114 |     }
  115 |     async enterOfficialmail(value){
  116 |         await this.officialmail.fill(value)
  117 |     }
  118 |     async enterOfficialphone(value){
  119 |         await this.officialcontact.fill(value)
  120 |     }
  121 |     async selectCurrencytype(currencytype){
  122 |         await this.currencytype.selectOption({label: currencytype})
  123 |     }
  124 |     async selectTimezone(timezone){
  125 |         await this.timezone.selectOption({label: timezone})
  126 |     }
  127 |  async enterfirststepdetails(){
  128 |         await this.enterTenantname.fill('cliq')
  129 |         await this.enterTenantcode.fill('cliq123')
  130 |         await this.enterTenantdomain.fill('cliq.com')
  131 |         await this.nextstepbutton.click()
  132 |        
  133 |     }
  134 |     async entertenantpassword(value){
  135 |         await this.adminpassword.fill(value)
  136 |     }
  137 |     async selectSubscriptionplan(value){
  138 |         await this.subcriptionplan.selectOption({label: value})
  139 |     }
  140 |     async selectBillingcycle(value){
  141 |         await this.billingcycle.selectOption({label: value})
  142 |     }   
  143 |     async enterEmployeelicense(value){
  144 |         await this.employeelicense.fill(value)
  145 |     }
  146 | 
  147 | async clickModulesfeatures(){
  148 |     await this.modulesfeatures.click()
  149 |     
  150 | }
  151 | async clickProvisiontenantbutton(){
  152 |     await this.provisiontenantbutton.click()    
  153 | }
  154 | async verifyclickediticonbutton(){
  155 |     await this.editiconbutton.click()
  156 | }
  157 | async verifyactivatebutton(){
  158 |     await this.activatebutton.click()
  159 | }
  160 | async verifydeleteiconbutton(){
  161 |     await this.deletebutton.click()
  162 | }
```