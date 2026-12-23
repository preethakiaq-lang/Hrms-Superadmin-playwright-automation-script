# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Tenantmanagement.feature.spec.js >> HRMS super Admin panel Tenant management >> Verify Tenant management  second nextstep content >> Example #1
- Location: .features-gen\features\Tenantmanagement.feature.spec.js:57:9

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.selectOption: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//select[@name=\'industry\']')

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
      - generic [ref=e103]:
        - generic [ref=e104]:
          - generic [ref=e105]:
            - heading "Tenant & Organization Management" [level=1] [ref=e106]
            - paragraph [ref=e107]: Manage multi-tenant isolation strategies, database provisioning, and enterprise plans
          - button "Add New Tenant" [ref=e108] [cursor=pointer]
        - generic [ref=e111]:
          - generic [ref=e113]:
            - paragraph [ref=e114]: Total Tenants
            - heading "3" [level=3] [ref=e115]
            - paragraph [ref=e116]: Registered Organizations
          - generic [ref=e123]:
            - paragraph [ref=e124]: Active Tenants
            - heading "2" [level=3] [ref=e125]
            - paragraph [ref=e126]: Operational Instances
          - generic [ref=e132]:
            - paragraph [ref=e133]: Dedicated DBs
            - heading "0" [level=3] [ref=e134]
            - paragraph [ref=e135]: Separate Tenant Databases
          - generic [ref=e141]:
            - paragraph [ref=e142]: Total Licenses
            - heading "150" [level=3] [ref=e143]
            - paragraph [ref=e144]: Allocated User Seats
        - generic [ref=e151]:
          - textbox "Search tenant name, code, domain, email..." [ref=e156]
          - generic [ref=e157]:
            - combobox [ref=e158] [cursor=pointer]:
              - option "All Statuses" [selected]
              - option "Active"
              - option "Suspended / Inactive"
            - combobox [ref=e159] [cursor=pointer]:
              - option "All DB Strategies" [selected]
              - option "Shared Database"
              - option "Dedicated Database"
        - generic [ref=e160]:
          - table [ref=e162]:
            - rowgroup [ref=e163]:
              - row [ref=e164]:
                - columnheader "Organization" [ref=e165]
                - columnheader "Tenant Code" [ref=e166]
                - columnheader "Domain" [ref=e167]
                - columnheader "Database Strategy" [ref=e168]
                - columnheader "Plan & Licenses" [ref=e169]
                - columnheader "Status" [ref=e170]
                - columnheader "Created Date" [ref=e171]
                - columnheader "Actions" [ref=e172]
            - rowgroup [ref=e173]:
              - row [ref=e174]:
                - cell "C company office@gmail.com" [ref=e175]:
                  - generic [ref=e176]:
                    - generic [ref=e177]: C
                    - generic [ref=e178]:
                      - generic [ref=e179]: company
                      - generic [ref=e180]: office@gmail.com
                - cell "12345" [ref=e181]
                - cell "hr .hrms.com" [ref=e182]:
                  - generic [ref=e183]:
                    - generic [ref=e184]: hr
                    - generic [ref=e185]: .hrms.com
                - cell "Shared DB" [ref=e186]
                - cell "Business 50 seats" [ref=e193]:
                  - generic [ref=e194]: Business
                  - generic [ref=e195]: 50 seats
                - cell "Suspended" [ref=e196]
                - cell "12/22/2026" [ref=e198]
                - cell [ref=e199]:
                  - generic [ref=e200]:
                    - button "View Details" [ref=e201] [cursor=pointer]
                    - button "Activate Tenant" [ref=e205] [cursor=pointer]
                    - button "Archive Tenant" [ref=e208] [cursor=pointer]
              - row [ref=e212]:
                - cell "T Test 1 test@gmail.com" [ref=e213]:
                  - generic [ref=e214]:
                    - generic [ref=e215]: T
                    - generic [ref=e216]:
                      - generic [ref=e217]: Test 1
                      - generic [ref=e218]: test@gmail.com
                - cell "TEST10002" [ref=e219]
                - cell "testtech2 .hrms.com" [ref=e220]:
                  - generic [ref=e221]:
                    - generic [ref=e222]: testtech2
                    - generic [ref=e223]: .hrms.com
                - cell "Shared DB" [ref=e224]
                - cell "Professional 50 seats" [ref=e231]:
                  - generic [ref=e232]: Professional
                  - generic [ref=e233]: 50 seats
                - cell "Active" [ref=e234]
                - cell "12/17/2026" [ref=e236]
                - cell [ref=e237]:
                  - generic [ref=e238]:
                    - button "View Details" [ref=e239] [cursor=pointer]
                    - button "Suspend Tenant" [ref=e243] [cursor=pointer]
                    - button "Archive Tenant" [ref=e246] [cursor=pointer]
              - row [ref=e250]:
                - cell "T Test Tech sivashankarrajendran13@gmail.com" [ref=e251]:
                  - generic [ref=e252]:
                    - generic [ref=e253]: T
                    - generic [ref=e254]:
                      - generic [ref=e255]: Test Tech
                      - generic [ref=e256]: sivashankarrajendran13@gmail.com
                - cell "TESTTECH0001" [ref=e257]
                - cell "testtech .hrms.com" [ref=e258]:
                  - generic [ref=e259]:
                    - generic [ref=e260]: testtech
                    - generic [ref=e261]: .hrms.com
                - cell "Shared DB" [ref=e262]
                - cell "Professional 50 seats" [ref=e269]:
                  - generic [ref=e270]: Professional
                  - generic [ref=e271]: 50 seats
                - cell "Active" [ref=e272]
                - cell "12/17/2026" [ref=e274]
                - cell [ref=e275]:
                  - generic [ref=e276]:
                    - button "View Details" [ref=e277] [cursor=pointer]
                    - button "Suspend Tenant" [ref=e281] [cursor=pointer]
                    - button "Archive Tenant" [ref=e284] [cursor=pointer]
          - generic [ref=e288]:
            - generic [ref=e289]:
              - text: Showing
              - strong [ref=e290]: "3"
              - text: of
              - strong [ref=e291]: "3"
              - text: tenants
            - generic [ref=e292]:
              - button [disabled] [ref=e293] [cursor=pointer]
              - generic [ref=e296]: Page 1 of 1
              - button [disabled] [ref=e297] [cursor=pointer]
        - generic [ref=e301]:
          - generic [ref=e302]:
            - generic [ref=e303]:
              - heading "Add New Tenant" [level=2] [ref=e304]
              - paragraph [ref=e305]: Provision a new enterprise tenant organization with database strategy
            - button [ref=e306]
          - generic [ref=e310]:
            - generic [ref=e311]: Company
            - generic [ref=e319]:
              - generic [ref=e320]: "2"
              - generic [ref=e321]: Contact
            - generic [ref=e324]:
              - generic [ref=e325]: "3"
              - generic [ref=e326]: Admin
            - generic [ref=e329]:
              - generic [ref=e330]: "4"
              - generic [ref=e331]: Subscription & DB
            - generic [ref=e334]:
              - generic [ref=e335]: "5"
              - generic [ref=e336]: Modules
          - generic [ref=e337]:
            - heading "2. Contact & Regional Settings" [level=3] [ref=e338]
            - generic [ref=e339]:
              - generic [ref=e340]:
                - generic [ref=e341]: Official Company Email *
                - textbox "admin@acme.com" [ref=e342]
              - generic [ref=e343]:
                - generic [ref=e344]: Company Phone *
                - textbox "+1 (555) 019-2834" [active] [ref=e345]: "1234567890"
              - generic [ref=e346]:
                - generic [ref=e347]: Currency
                - combobox [ref=e348]:
                  - option "USD ($)" [selected]
                  - option "INR (₹)"
                  - option "EUR (€)"
                  - option "GBP (£)"
                  - option "AED (د.إ)"
                  - option "CAD ($)"
              - generic [ref=e349]:
                - generic [ref=e350]: Timezone
                - combobox [ref=e351]:
                  - option "UTC (Coordinated Universal Time)" [selected]
                  - option "Asia/Kolkata (IST +5:30)"
                  - option "America/New_York (EST -5:00)"
                  - option "America/Los_Angeles (PST -8:00)"
                  - option "Europe/London (GMT +0:00)"
                  - option "Asia/Dubai (GST +4:00)"
                  - option "Asia/Singapore (SGT +8:00)"
          - generic [ref=e352]:
            - generic [ref=e353]: Step 2 of 5
            - generic [ref=e354]:
              - button "Previous" [ref=e355] [cursor=pointer]
              - button "Next Step" [ref=e356] [cursor=pointer]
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
  29  |       //
  30  |       this.officialmail = page.locator("//input[@type='email']")
  31  |       this.officialcontact = page.locator("//input[@type='tel']")
  32  |       this.currencytype = page.locator("//select[@name='currency']")
  33  |       this.timezone = page.locator("//select[@name='timeZone']")
  34  |     }
  35  | 
  36  |     async clickTenantmanagement(){
  37  |         await this.tenantmanagement.click()
  38  |     }
  39  |     async getTenantmanagementheading(){
  40  |         return await this.tenantmanagementheadinbg.textContent()
  41  |     } 
  42  |     async getTenantsummarycards(){
  43  |         return await this.tenantsummaycards.allTextContents()
  44  |     }
  45  |     async getTenantlist(){
  46  |         return await this.tenantlist.allTextContents()
  47  |     }
  48  |     async getAllstatus(){
  49  |         return await this.allstatus.allTextContents()
  50  |     }  
  51  |     async getDbstatus(){
  52  |         return await this.dbstatus.allTextContents()
  53  |     }  
  54  |     async enterSearchtenant(searchtext){
  55  |         await this.searchtenant.fill(searchtext)
  56  |     }
  57  |     async getSearchtenant(){
  58  |         return await this.searchtenant.inputValue()
  59  |     }
  60  |     async selectAllstatus(status){
  61  |         await this.allstatus.selectOption({label: status})
  62  |     }
  63  |     async selectDbstatus(status){
  64  |         await this.dbstatus.selectOption({label: status})
  65  |     }
  66  | 
  67  |     async clickNewtenant(){
  68  |         await this.newtenant.click()
  69  |     }   
  70  | 
  71  |     async enterTenantname(tenantname){
  72  |         await this.tenantname.fill(tenantname)
  73  |     }      
  74  | 
  75  |     async enterTenantcode(tenantcode){
  76  |         await this.tenantcode.fill(tenantcode)
  77  |     }
  78  |     async enterTenantdomain(tenantdomain){
  79  |         await this.tenantdomain.fill(tenantdomain)
  80  |     }
  81  |     async selectIndustrytype(industrytype){
> 82  |         await this.industrytype.selectOption({label: industrytype})
      |                                 ^ Error: locator.selectOption: Test timeout of 30000ms exceeded.
  83  |     }
  84  |     async selectCountrytype(countrytype){
  85  |         await this.countrytype.selectOption({label: countrytype})
  86  |     }   
  87  |     async clickNextstepbutton(){
  88  |         await this.nextstepbutton.click()
  89  |     }
  90  |     async enterOfficialmail(value){
  91  |         await this.officialmail.fill(value)
  92  |     }
  93  |     async enterOfficialphone(value){
  94  |         await this.officialcontact.fill(value)
  95  |     }
  96  |     async selectCurrencytype(currencytype){
  97  |         await this.currencytype.selectOption({label: currencytype})
  98  |     }
  99  |     async selectTimezone(timezone){
  100 |         await this.timezone.selectOption({label: timezone})
  101 |     }
  102 |  async enterfirststepdetails(){
  103 |         await this.enterTenantname.fill('cliq')
  104 |         await this.enterTenantcode.fill('cliq123')
  105 |         await this.enterTenantdomain.fill('cliq.com')
  106 |         await this.nextstepbutton.click()
  107 |        
  108 |     }
  109 | }
```