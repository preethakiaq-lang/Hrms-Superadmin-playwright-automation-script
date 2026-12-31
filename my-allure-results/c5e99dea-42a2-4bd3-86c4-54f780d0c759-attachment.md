# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Tenantmanagement.feature.spec.js >> HRMS super Admin panel Tenant management >> Verify Tenant management  list details
- Location: .features-gen\features\Tenantmanagement.feature.spec.js:83:7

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
            - heading "9" [level=3] [ref=e115]
            - paragraph [ref=e116]: Registered Organizations
          - generic [ref=e123]:
            - paragraph [ref=e124]: Active Tenants
            - heading "6" [level=3] [ref=e125]
            - paragraph [ref=e126]: Operational Instances
          - generic [ref=e132]:
            - paragraph [ref=e133]: Dedicated DBs
            - heading "3" [level=3] [ref=e134]
            - paragraph [ref=e135]: Separate Tenant Databases
          - generic [ref=e141]:
            - paragraph [ref=e142]: Total Licenses
            - heading "610" [level=3] [ref=e143]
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
                - cell "S Siva Tech Corp siva@gmail.com" [ref=e175]:
                  - generic [ref=e176]:
                    - generic [ref=e177]: S
                    - generic [ref=e178]:
                      - generic [ref=e179]: Siva Tech Corp
                      - generic [ref=e180]: siva@gmail.com
                - cell "SIVATECH0001" [ref=e181]
                - cell "sivatech .hrms.com" [ref=e182]:
                  - generic [ref=e183]:
                    - generic [ref=e184]: sivatech
                    - generic [ref=e185]: .hrms.com
                - cell "Dedicated DB" [ref=e186]
                - cell "Enterprise 100 seats" [ref=e192]:
                  - generic [ref=e193]: Enterprise
                  - generic [ref=e194]: 100 seats
                - cell "Active" [ref=e195]
                - cell "12/30/2026" [ref=e197]
                - cell [ref=e198]:
                  - generic [ref=e199]:
                    - button "View Details" [active] [ref=e200] [cursor=pointer]
                    - button "Suspend Tenant" [ref=e204] [cursor=pointer]
                    - button "Archive Tenant" [ref=e207] [cursor=pointer]
              - row [ref=e211]:
                - cell "V Vikas Tech Corp info@vikash.com" [ref=e212]:
                  - generic [ref=e213]:
                    - generic [ref=e214]: V
                    - generic [ref=e215]:
                      - generic [ref=e216]: Vikas Tech Corp
                      - generic [ref=e217]: info@vikash.com
                - cell "VIKAS001" [ref=e218]
                - cell "vikashtech .hrms.com" [ref=e219]:
                  - generic [ref=e220]:
                    - generic [ref=e221]: vikashtech
                    - generic [ref=e222]: .hrms.com
                - cell "Shared DB" [ref=e223]
                - cell "Enterprise 100 seats" [ref=e230]:
                  - generic [ref=e231]: Enterprise
                  - generic [ref=e232]: 100 seats
                - cell "Active" [ref=e233]
                - cell "12/30/2026" [ref=e235]
                - cell [ref=e236]:
                  - generic [ref=e237]:
                    - button "View Details" [ref=e238] [cursor=pointer]
                    - button "Suspend Tenant" [ref=e242] [cursor=pointer]
                    - button "Archive Tenant" [ref=e245] [cursor=pointer]
              - row [ref=e249]:
                - cell "D Dedicated Tech Corp owner@dedicatedtech.com" [ref=e250]:
                  - generic [ref=e251]:
                    - generic [ref=e252]: D
                    - generic [ref=e253]:
                      - generic [ref=e254]: Dedicated Tech Corp
                      - generic [ref=e255]: owner@dedicatedtech.com
                - cell "DEDICATED01" [ref=e256]
                - cell "dedicatedtech .hrms.com" [ref=e257]:
                  - generic [ref=e258]:
                    - generic [ref=e259]: dedicatedtech
                    - generic [ref=e260]: .hrms.com
                - cell "Dedicated DB" [ref=e261]
                - cell "Enterprise 100 seats" [ref=e267]:
                  - generic [ref=e268]: Enterprise
                  - generic [ref=e269]: 100 seats
                - cell "Active" [ref=e270]
                - cell "12/30/2026" [ref=e272]
                - cell [ref=e273]:
                  - generic [ref=e274]:
                    - button "View Details" [ref=e275] [cursor=pointer]
                    - button "Suspend Tenant" [ref=e279] [cursor=pointer]
                    - button "Archive Tenant" [ref=e282] [cursor=pointer]
              - row [ref=e286]:
                - cell "S Shared Tech Corp owner@sharedtech.com" [ref=e287]:
                  - generic [ref=e288]:
                    - generic [ref=e289]: S
                    - generic [ref=e290]:
                      - generic [ref=e291]: Shared Tech Corp
                      - generic [ref=e292]: owner@sharedtech.com
                - cell "SHARED01" [ref=e293]
                - cell "sharedtech .hrms.com" [ref=e294]:
                  - generic [ref=e295]:
                    - generic [ref=e296]: sharedtech
                    - generic [ref=e297]: .hrms.com
                - cell "Shared DB" [ref=e298]
                - cell "Enterprise 100 seats" [ref=e305]:
                  - generic [ref=e306]: Enterprise
                  - generic [ref=e307]: 100 seats
                - cell "Active" [ref=e308]
                - cell "12/30/2026" [ref=e310]
                - cell [ref=e311]:
                  - generic [ref=e312]:
                    - button "View Details" [ref=e313] [cursor=pointer]
                    - button "Suspend Tenant" [ref=e317] [cursor=pointer]
                    - button "Archive Tenant" [ref=e320] [cursor=pointer]
              - row [ref=e324]:
                - cell "T Test Tenant test@example.com" [ref=e325]:
                  - generic [ref=e326]:
                    - generic [ref=e327]: T
                    - generic [ref=e328]:
                      - generic [ref=e329]: Test Tenant
                      - generic [ref=e330]: test@example.com
                - cell "TT002" [ref=e331]
                - cell "testtenant .hrms.com" [ref=e332]:
                  - generic [ref=e333]:
                    - generic [ref=e334]: testtenant
                    - generic [ref=e335]: .hrms.com
                - cell "Shared DB" [ref=e336]
                - cell "Professional 10 seats" [ref=e343]:
                  - generic [ref=e344]: Professional
                  - generic [ref=e345]: 10 seats
                - cell "Suspended" [ref=e346]
                - cell "12/23/2026" [ref=e348]
                - cell [ref=e349]:
                  - generic [ref=e350]:
                    - button "View Details" [ref=e351] [cursor=pointer]
                    - button "Activate Tenant" [ref=e355] [cursor=pointer]
                    - button "Archive Tenant" [ref=e358] [cursor=pointer]
              - row [ref=e362]:
                - cell "Z zczvczxv preetha.kiaq@gmail.com" [ref=e363]:
                  - generic [ref=e364]:
                    - generic [ref=e365]: Z
                    - generic [ref=e366]:
                      - generic [ref=e367]: zczvczxv
                      - generic [ref=e368]: preetha.kiaq@gmail.com
                - cell "XVCXV" [ref=e369]
                - cell "vxvx .hrms.com" [ref=e370]:
                  - generic [ref=e371]:
                    - generic [ref=e372]: vxvx
                    - generic [ref=e373]: .hrms.com
                - cell "Dedicated DB" [ref=e374]
                - cell "Professional 50 seats" [ref=e380]:
                  - generic [ref=e381]: Professional
                  - generic [ref=e382]: 50 seats
                - cell "Active" [ref=e383]
                - cell "12/23/2026" [ref=e385]
                - cell [ref=e386]:
                  - generic [ref=e387]:
                    - button "View Details" [ref=e388] [cursor=pointer]
                    - button "Suspend Tenant" [ref=e392] [cursor=pointer]
                    - button "Archive Tenant" [ref=e395] [cursor=pointer]
              - row [ref=e399]:
                - cell "C company office@gmail.com" [ref=e400]:
                  - generic [ref=e401]:
                    - generic [ref=e402]: C
                    - generic [ref=e403]:
                      - generic [ref=e404]: company
                      - generic [ref=e405]: office@gmail.com
                - cell "12345" [ref=e406]
                - cell "hr .hrms.com" [ref=e407]:
                  - generic [ref=e408]:
                    - generic [ref=e409]: hr
                    - generic [ref=e410]: .hrms.com
                - cell "Shared DB" [ref=e411]
                - cell "Business 50 seats" [ref=e418]:
                  - generic [ref=e419]: Business
                  - generic [ref=e420]: 50 seats
                - cell "Suspended" [ref=e421]
                - cell "12/22/2026" [ref=e423]
                - cell [ref=e424]:
                  - generic [ref=e425]:
                    - button "View Details" [ref=e426] [cursor=pointer]
                    - button "Activate Tenant" [ref=e430] [cursor=pointer]
                    - button "Archive Tenant" [ref=e433] [cursor=pointer]
              - row [ref=e437]:
                - cell "T Test 1 test@gmail.com" [ref=e438]:
                  - generic [ref=e439]:
                    - generic [ref=e440]: T
                    - generic [ref=e441]:
                      - generic [ref=e442]: Test 1
                      - generic [ref=e443]: test@gmail.com
                - cell "TEST10002" [ref=e444]
                - cell "testtech2 .hrms.com" [ref=e445]:
                  - generic [ref=e446]:
                    - generic [ref=e447]: testtech2
                    - generic [ref=e448]: .hrms.com
                - cell "Shared DB" [ref=e449]
                - cell "Professional 50 seats" [ref=e456]:
                  - generic [ref=e457]: Professional
                  - generic [ref=e458]: 50 seats
                - cell "Suspended" [ref=e459]
                - cell "12/17/2026" [ref=e461]
                - cell [ref=e462]:
                  - generic [ref=e463]:
                    - button "View Details" [ref=e464] [cursor=pointer]
                    - button "Activate Tenant" [ref=e468] [cursor=pointer]
                    - button "Archive Tenant" [ref=e471] [cursor=pointer]
              - row [ref=e475]:
                - cell "T Test Tech sivashankarrajendran13@gmail.com" [ref=e476]:
                  - generic [ref=e477]:
                    - generic [ref=e478]: T
                    - generic [ref=e479]:
                      - generic [ref=e480]: Test Tech
                      - generic [ref=e481]: sivashankarrajendran13@gmail.com
                - cell "TESTTECH0001" [ref=e482]
                - cell "testtech .hrms.com" [ref=e483]:
                  - generic [ref=e484]:
                    - generic [ref=e485]: testtech
                    - generic [ref=e486]: .hrms.com
                - cell "Shared DB" [ref=e487]
                - cell "Professional 50 seats" [ref=e494]:
                  - generic [ref=e495]: Professional
                  - generic [ref=e496]: 50 seats
                - cell "Active" [ref=e497]
                - cell "12/17/2026" [ref=e499]
                - cell [ref=e500]:
                  - generic [ref=e501]:
                    - button "View Details" [ref=e502] [cursor=pointer]
                    - button "Suspend Tenant" [ref=e506] [cursor=pointer]
                    - button "Archive Tenant" [ref=e509] [cursor=pointer]
          - generic [ref=e513]:
            - generic [ref=e514]:
              - text: Showing
              - strong [ref=e515]: "9"
              - text: of
              - strong [ref=e516]: "9"
              - text: tenants
            - generic [ref=e517]:
              - button [disabled] [ref=e518] [cursor=pointer]
              - generic [ref=e521]: Page 1 of 1
              - button [disabled] [ref=e522] [cursor=pointer]
        - generic [ref=e526]:
          - generic [ref=e527]:
            - generic [ref=e528]:
              - generic [ref=e529]: S
              - generic [ref=e530]:
                - heading "Siva Tech Corp" [level=3] [ref=e531]
                - paragraph [ref=e532]: "Code: SIVATECH0001"
            - button "✕" [ref=e533]
          - generic [ref=e534]:
            - generic [ref=e535]:
              - generic [ref=e536]: Database Strategy
              - text: Dedicated Database
            - generic [ref=e537]:
              - generic [ref=e538]: Database Name
              - generic [ref=e539]: tenant_sivatech0001
            - generic [ref=e540]:
              - generic [ref=e541]: Subscription Plan
              - text: Enterprise
            - generic [ref=e542]:
              - generic [ref=e543]: Allocated Licenses
              - generic [ref=e544]: 100 seats
            - generic [ref=e545]:
              - generic [ref=e546]: Company Email
              - generic [ref=e547]: siva@gmail.com
            - generic [ref=e548]:
              - generic [ref=e549]: Phone Number
              - text: "9876543310"
          - button "Close" [ref=e551] [cursor=pointer]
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