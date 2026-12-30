# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Tenantmanagement.feature.spec.js >> HRMS super Admin panel Tenant management >> Verify Tenant management  list details
- Location: .features-gen\features\Tenantmanagement.feature.spec.js:114:7

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for locator('xpath=(//button[@title=\'Activate Tenant\'])[1]')
    - locator resolved to <button type="button" title="Activate Tenant" class="p-1.5 rounded-lg transition cursor-pointer hover:bg-emerald-50 text-gray-400 hover:text-emerald-600">…</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 p-4">…</div> intercepts pointer events
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 p-4">…</div> intercepts pointer events
    - retrying click action
      - waiting 100ms
    74 × waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - <div class="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 p-4">…</div> intercepts pointer events
     - retrying click action
       - waiting 500ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling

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
            - heading "5" [level=3] [ref=e115]
            - paragraph [ref=e116]: Registered Organizations
          - generic [ref=e123]:
            - paragraph [ref=e124]: Active Tenants
            - heading "3" [level=3] [ref=e125]
            - paragraph [ref=e126]: Operational Instances
          - generic [ref=e132]:
            - paragraph [ref=e133]: Dedicated DBs
            - heading "1" [level=3] [ref=e134]
            - paragraph [ref=e135]: Separate Tenant Databases
          - generic [ref=e141]:
            - paragraph [ref=e142]: Total Licenses
            - heading "210" [level=3] [ref=e143]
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
                - cell "T Test Tenant test@example.com" [ref=e175]:
                  - generic [ref=e176]:
                    - generic [ref=e177]: T
                    - generic [ref=e178]:
                      - generic [ref=e179]: Test Tenant
                      - generic [ref=e180]: test@example.com
                - cell "TT002" [ref=e181]
                - cell "testtenant .hrms.com" [ref=e182]:
                  - generic [ref=e183]:
                    - generic [ref=e184]: testtenant
                    - generic [ref=e185]: .hrms.com
                - cell "Shared DB" [ref=e186]
                - cell "Professional 10 seats" [ref=e193]:
                  - generic [ref=e194]: Professional
                  - generic [ref=e195]: 10 seats
                - cell "Active" [ref=e196]
                - cell "12/23/2026" [ref=e198]
                - cell [ref=e199]:
                  - generic [ref=e200]:
                    - button "View Details" [active] [ref=e201] [cursor=pointer]
                    - button "Suspend Tenant" [ref=e205] [cursor=pointer]
                    - button "Archive Tenant" [ref=e208] [cursor=pointer]
              - row [ref=e212]:
                - cell "Z zczvczxv preetha.kiaq@gmail.com" [ref=e213]:
                  - generic [ref=e214]:
                    - generic [ref=e215]: Z
                    - generic [ref=e216]:
                      - generic [ref=e217]: zczvczxv
                      - generic [ref=e218]: preetha.kiaq@gmail.com
                - cell "XVCXV" [ref=e219]
                - cell "vxvx .hrms.com" [ref=e220]:
                  - generic [ref=e221]:
                    - generic [ref=e222]: vxvx
                    - generic [ref=e223]: .hrms.com
                - cell "Dedicated DB" [ref=e224]
                - cell "Professional 50 seats" [ref=e230]:
                  - generic [ref=e231]: Professional
                  - generic [ref=e232]: 50 seats
                - cell "Active" [ref=e233]
                - cell "12/23/2026" [ref=e235]
                - cell [ref=e236]:
                  - generic [ref=e237]:
                    - button "View Details" [ref=e238] [cursor=pointer]
                    - button "Suspend Tenant" [ref=e242] [cursor=pointer]
                    - button "Archive Tenant" [ref=e245] [cursor=pointer]
              - row [ref=e249]:
                - cell "C company office@gmail.com" [ref=e250]:
                  - generic [ref=e251]:
                    - generic [ref=e252]: C
                    - generic [ref=e253]:
                      - generic [ref=e254]: company
                      - generic [ref=e255]: office@gmail.com
                - cell "12345" [ref=e256]
                - cell "hr .hrms.com" [ref=e257]:
                  - generic [ref=e258]:
                    - generic [ref=e259]: hr
                    - generic [ref=e260]: .hrms.com
                - cell "Shared DB" [ref=e261]
                - cell "Business 50 seats" [ref=e268]:
                  - generic [ref=e269]: Business
                  - generic [ref=e270]: 50 seats
                - cell "Suspended" [ref=e271]
                - cell "12/22/2026" [ref=e273]
                - cell [ref=e274]:
                  - generic [ref=e275]:
                    - button "View Details" [ref=e276] [cursor=pointer]
                    - button "Activate Tenant" [ref=e280] [cursor=pointer]
                    - button "Archive Tenant" [ref=e283] [cursor=pointer]
              - row [ref=e287]:
                - cell "T Test 1 test@gmail.com" [ref=e288]:
                  - generic [ref=e289]:
                    - generic [ref=e290]: T
                    - generic [ref=e291]:
                      - generic [ref=e292]: Test 1
                      - generic [ref=e293]: test@gmail.com
                - cell "TEST10002" [ref=e294]
                - cell "testtech2 .hrms.com" [ref=e295]:
                  - generic [ref=e296]:
                    - generic [ref=e297]: testtech2
                    - generic [ref=e298]: .hrms.com
                - cell "Shared DB" [ref=e299]
                - cell "Professional 50 seats" [ref=e306]:
                  - generic [ref=e307]: Professional
                  - generic [ref=e308]: 50 seats
                - cell "Suspended" [ref=e309]
                - cell "12/17/2026" [ref=e311]
                - cell [ref=e312]:
                  - generic [ref=e313]:
                    - button "View Details" [ref=e314] [cursor=pointer]
                    - button "Activate Tenant" [ref=e318] [cursor=pointer]
                    - button "Archive Tenant" [ref=e321] [cursor=pointer]
              - row [ref=e325]:
                - cell "T Test Tech sivashankarrajendran13@gmail.com" [ref=e326]:
                  - generic [ref=e327]:
                    - generic [ref=e328]: T
                    - generic [ref=e329]:
                      - generic [ref=e330]: Test Tech
                      - generic [ref=e331]: sivashankarrajendran13@gmail.com
                - cell "TESTTECH0001" [ref=e332]
                - cell "testtech .hrms.com" [ref=e333]:
                  - generic [ref=e334]:
                    - generic [ref=e335]: testtech
                    - generic [ref=e336]: .hrms.com
                - cell "Shared DB" [ref=e337]
                - cell "Professional 50 seats" [ref=e344]:
                  - generic [ref=e345]: Professional
                  - generic [ref=e346]: 50 seats
                - cell "Active" [ref=e347]
                - cell "12/17/2026" [ref=e349]
                - cell [ref=e350]:
                  - generic [ref=e351]:
                    - button "View Details" [ref=e352] [cursor=pointer]
                    - button "Suspend Tenant" [ref=e356] [cursor=pointer]
                    - button "Archive Tenant" [ref=e359] [cursor=pointer]
          - generic [ref=e363]:
            - generic [ref=e364]:
              - text: Showing
              - strong [ref=e365]: "5"
              - text: of
              - strong [ref=e366]: "5"
              - text: tenants
            - generic [ref=e367]:
              - button [disabled] [ref=e368] [cursor=pointer]
              - generic [ref=e371]: Page 1 of 1
              - button [disabled] [ref=e372] [cursor=pointer]
        - generic [ref=e376]:
          - generic [ref=e377]:
            - generic [ref=e378]:
              - generic [ref=e379]: T
              - generic [ref=e380]:
                - heading "Test Tenant" [level=3] [ref=e381]
                - paragraph [ref=e382]: "Code: TT002"
            - button "✕" [ref=e383]
          - generic [ref=e384]:
            - generic [ref=e385]:
              - generic [ref=e386]: Database Strategy
              - text: Shared Database
            - generic [ref=e387]:
              - generic [ref=e388]: Database Name
              - generic [ref=e389]: postgres
            - generic [ref=e390]:
              - generic [ref=e391]: Subscription Plan
              - text: Professional
            - generic [ref=e392]:
              - generic [ref=e393]: Allocated Licenses
              - generic [ref=e394]: 10 seats
            - generic [ref=e395]:
              - generic [ref=e396]: Company Email
              - generic [ref=e397]: test@example.com
            - generic [ref=e398]:
              - generic [ref=e399]: Phone Number
              - text: "1234567890"
          - button "Close" [ref=e401] [cursor=pointer]
```

# Test source

```ts
  58  | this.closebutton =page.getByRole("button", { name: "Close", exact: true,});
  59  |     }
  60  | 
  61  |     async clickTenantmanagement(){
  62  |         await this.tenantmanagement.click()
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
> 158 |     await this.activatebutton.click()
      |                               ^ Error: locator.click: Test timeout of 60000ms exceeded.
  159 | }
  160 | async verifydeleteiconbutton(){
  161 |     await this.deletebutton.click()
  162 | }
  163 | async verifyclosebutton(){
  164 |     await this.closebutton.click()
  165 | }
  166 | }
```