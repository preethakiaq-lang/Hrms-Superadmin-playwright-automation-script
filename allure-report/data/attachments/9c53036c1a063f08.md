# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Tenantmanagement.feature.spec.js >> HRMS super Admin panel Tenant management >> Creating new tenant management >> Example #1
- Location: .features-gen\features\Tenantmanagement.feature.spec.js:29:9

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.selectOption: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//select[@name=\'industry\']')
    - locator resolved to <select name="industry" class="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:border-black outline-none">…</select>
  - attempting select option action
    2 × waiting for element to be visible and enabled
      - did not find some options
    - retrying select option action
    - waiting 20ms
    2 × waiting for element to be visible and enabled
      - did not find some options
    - retrying select option action
      - waiting 100ms
    55 × waiting for element to be visible and enabled
       - did not find some options
     - retrying select option action
       - waiting 500ms
    - waiting for element to be visible and enabled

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
            - generic [ref=e312]:
              - generic [ref=e313]: "1"
              - generic [ref=e314]: Company
            - generic [ref=e317]:
              - generic [ref=e318]: "2"
              - generic [ref=e319]: Contact
            - generic [ref=e322]:
              - generic [ref=e323]: "3"
              - generic [ref=e324]: Admin
            - generic [ref=e327]:
              - generic [ref=e328]: "4"
              - generic [ref=e329]: Subscription & DB
            - generic [ref=e332]:
              - generic [ref=e333]: "5"
              - generic [ref=e334]: Modules
          - generic [ref=e335]:
            - heading "1. Company Information" [level=3] [ref=e336]
            - generic [ref=e337]:
              - generic [ref=e338]:
                - generic [ref=e339]: Company Legal Name *
                - textbox "e.g. Acme Global Inc." [ref=e340]
              - generic [ref=e341]:
                - generic [ref=e342]: Tenant Code (Identifier) *
                - textbox "e.g. ACME" [ref=e343]: csdvds
              - generic [ref=e344]:
                - generic [ref=e345]: Domain / Subdomain *
                - generic [ref=e346]:
                  - textbox "acme" [active] [ref=e347]: domain
                  - generic [ref=e348]: .hrms.com
              - generic [ref=e349]:
                - generic [ref=e350]: Industry
                - combobox [ref=e351]:
                  - option "Technology & Software" [selected]
                  - option "Finance & Banking"
                  - option "Healthcare & Pharma"
                  - option "Manufacturing"
                  - option "Retail & E-commerce"
                  - option "Professional Services"
              - generic [ref=e352]:
                - generic [ref=e353]: Country
                - combobox [ref=e354]:
                  - option "United States" [selected]
                  - option "India"
                  - option "United Kingdom"
                  - option "Canada"
                  - option "Australia"
                  - option "Singapore"
                  - option "United Arab Emirates"
          - generic [ref=e355]:
            - generic [ref=e356]: Step 1 of 5
            - button "Next Step" [ref=e358] [cursor=pointer]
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
  16 |       //
  17 |       this.newtenant = page.getByText(/Add New Tenant/).first()
  18 |       this.alertmessage = page.locator("//div[@role='alert']")
  19 |       this.tenantname = page.locator("//input[@name='companyName']")
  20 |       this.tenantcode = page.locator("//input[@name='tenantCode']")
  21 |       this.tenantdomain = page.locator("//input[@name='domain']")
  22 |       this.industrytype = page.locator("//select[@name='industry']")
  23 |       this.countrytype = page.locator("//select[@name='country']")
  24 |       this.nextstepbutton = page.locator("//button[@type='button']")
  25 |       this.tickgreencolourchange = page.locator("//*[@class='lucide lucide-check w-4 h-4']")
  26 |     }
  27 | 
  28 |     async clickTenantmanagement(){
  29 |         await this.tenantmanagement.click()
  30 |     }
  31 |     async getTenantmanagementheading(){
  32 |         return await this.tenantmanagementheadinbg.textContent()
  33 |     } 
  34 |     async getTenantsummarycards(){
  35 |         return await this.tenantsummaycards.allTextContents()
  36 |     }
  37 |     async getTenantlist(){
  38 |         return await this.tenantlist.allTextContents()
  39 |     }
  40 |     async getAllstatus(){
  41 |         return await this.allstatus.allTextContents()
  42 |     }  
  43 |     async getDbstatus(){
  44 |         return await this.dbstatus.allTextContents()
  45 |     }  
  46 |     async enterSearchtenant(searchtext){
  47 |         await this.searchtenant.fill(searchtext)
  48 |     }
  49 |     async getSearchtenant(){
  50 |         return await this.searchtenant.inputValue()
  51 |     }
  52 |     async selectAllstatus(status){
  53 |         await this.allstatus.selectOption({label: status})
  54 |     }
  55 |     async selectDbstatus(status){
  56 |         await this.dbstatus.selectOption({label: status})
  57 |     }
  58 | 
  59 |     async clickNewtenant(){
  60 |         await this.newtenant.click()
  61 |     }   
  62 | 
  63 |     async enterTenantname(tenantname){
  64 |         await this.tenantname.fill(tenantname)
  65 |     }      
  66 | 
  67 |     async enterTenantcode(tenantcode){
  68 |         await this.tenantcode.fill(tenantcode)
  69 |     }
  70 |     async enterTenantdomain(tenantdomain){
  71 |         await this.tenantdomain.fill(tenantdomain)
  72 |     }
  73 |     async selectIndustrytype(industrytype){
> 74 |         await this.industrytype.selectOption({label: industrytype})
     |                                 ^ Error: locator.selectOption: Test timeout of 30000ms exceeded.
  75 |     }
  76 |     async selectCountrytype(countrytype){
  77 |         await this.countrytype.selectOption({label: countrytype})
  78 |     }   
  79 |     async clickNextstepbutton(){
  80 |         await this.nextstepbutton.click()
  81 |     }
  82 | 
  83 | }
```