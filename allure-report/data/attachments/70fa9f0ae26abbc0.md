# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Tenantmanagement.feature.spec.js >> HRMS super Admin panel Tenant management >> Verify Tenant management  third nextstep content >> Example #1
- Location: .features-gen\features\Tenantmanagement.feature.spec.js:88:9

# Error details

```
ReferenceError: passworderror is not defined
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - region "Notifications Alt+T":
    - generic [ref=e3]:
      - alert [ref=e4]:
        - text: Welcome back, Super Admin!
        - button "close" [ref=e8] [cursor=pointer]
        - progressbar "notification timer" [ref=e13]
      - alert [ref=e14]:
        - text: Password must be at least 6 characters
        - button "close" [ref=e18] [cursor=pointer]
        - progressbar "notification timer" [ref=e23]
  - generic [ref=e24]:
    - navigation [ref=e25]:
      - generic [ref=e26]:
        - generic [ref=e27]:
          - button "Toggle Sidebar" [ref=e28] [cursor=pointer]
          - generic [ref=e30]:
            - generic [ref=e31]: HRMS
            - generic [ref=e32]: Platform Super Admin
        - textbox "Search tenants, subscriptions, modules..." [ref=e37]
        - generic [ref=e38]:
          - generic [ref=e39]: Cluster Healthy
          - button "Notifications" [ref=e42] [cursor=pointer]
          - button "S superadmin@hrms.com Root Administrator" [ref=e47] [cursor=pointer]:
            - generic [ref=e48]: S
            - generic [ref=e49]:
              - generic [ref=e50]: superadmin@hrms.com
              - generic [ref=e51]: Root Administrator
    - generic [ref=e54]:
      - complementary [ref=e56]:
        - generic [ref=e57]:
          - generic [ref=e63]:
            - generic [ref=e64]: Super Admin
            - generic [ref=e65]: Platform Console
          - textbox "Search navigation..." [ref=e71]
        - generic [ref=e72]:
          - link "Global Dashboard" [ref=e73] [cursor=pointer]:
            - /url: /dashboard
          - link "Tenant Management" [ref=e80] [cursor=pointer]:
            - /url: /tenant
          - button "Users & Roles" [ref=e87] [cursor=pointer]
          - link "Subscription & Billing" [ref=e97] [cursor=pointer]:
            - /url: /subscription_billing
          - link "Notification Templates" [ref=e103] [cursor=pointer]:
            - /url: /notification_templates
          - link "Analytics & Reports" [ref=e108] [cursor=pointer]:
            - /url: /analytics_reports
          - link "Support & Feedback" [ref=e112] [cursor=pointer]:
            - /url: /support_feedback
        - generic [ref=e118]:
          - generic [ref=e119]: Services Online
          - generic [ref=e122]: 13/13
      - generic [ref=e124]:
        - generic [ref=e125]:
          - generic [ref=e126]:
            - heading "Tenant & Organization Management" [level=1] [ref=e127]
            - paragraph [ref=e128]: Manage multi-tenant isolation strategies, database provisioning, and enterprise plans
          - button "Add New Tenant" [ref=e129] [cursor=pointer]
        - generic [ref=e132]:
          - generic [ref=e134]:
            - paragraph [ref=e135]: Total Tenants
            - heading "3" [level=3] [ref=e136]
            - paragraph [ref=e137]: Registered Organizations
          - generic [ref=e144]:
            - paragraph [ref=e145]: Active Tenants
            - heading "2" [level=3] [ref=e146]
            - paragraph [ref=e147]: Operational Instances
          - generic [ref=e153]:
            - paragraph [ref=e154]: Dedicated DBs
            - heading "0" [level=3] [ref=e155]
            - paragraph [ref=e156]: Separate Tenant Databases
          - generic [ref=e162]:
            - paragraph [ref=e163]: Total Licenses
            - heading "150" [level=3] [ref=e164]
            - paragraph [ref=e165]: Allocated User Seats
        - generic [ref=e172]:
          - textbox "Search tenant name, code, domain, email..." [ref=e177]
          - generic [ref=e178]:
            - combobox [ref=e179] [cursor=pointer]:
              - option "All Statuses" [selected]
              - option "Active"
              - option "Suspended / Inactive"
            - combobox [ref=e180] [cursor=pointer]:
              - option "All DB Strategies" [selected]
              - option "Shared Database"
              - option "Dedicated Database"
        - generic [ref=e181]:
          - table [ref=e183]:
            - rowgroup [ref=e184]:
              - row [ref=e185]:
                - columnheader "Organization" [ref=e186]
                - columnheader "Tenant Code" [ref=e187]
                - columnheader "Domain" [ref=e188]
                - columnheader "Database Strategy" [ref=e189]
                - columnheader "Plan & Licenses" [ref=e190]
                - columnheader "Status" [ref=e191]
                - columnheader "Created Date" [ref=e192]
                - columnheader "Actions" [ref=e193]
            - rowgroup [ref=e194]:
              - row [ref=e195]:
                - cell "C company office@gmail.com" [ref=e196]:
                  - generic [ref=e197]:
                    - generic [ref=e198]: C
                    - generic [ref=e199]:
                      - generic [ref=e200]: company
                      - generic [ref=e201]: office@gmail.com
                - cell "12345" [ref=e202]
                - cell "hr .hrms.com" [ref=e203]:
                  - generic [ref=e204]:
                    - generic [ref=e205]: hr
                    - generic [ref=e206]: .hrms.com
                - cell "Shared DB" [ref=e207]
                - cell "Business 50 seats" [ref=e214]:
                  - generic [ref=e215]: Business
                  - generic [ref=e216]: 50 seats
                - cell "Suspended" [ref=e217]
                - cell "12/22/2026" [ref=e219]
                - cell [ref=e220]:
                  - generic [ref=e221]:
                    - button "View Details" [ref=e222] [cursor=pointer]
                    - button "Activate Tenant" [ref=e226] [cursor=pointer]
                    - button "Archive Tenant" [ref=e229] [cursor=pointer]
              - row [ref=e233]:
                - cell "T Test 1 test@gmail.com" [ref=e234]:
                  - generic [ref=e235]:
                    - generic [ref=e236]: T
                    - generic [ref=e237]:
                      - generic [ref=e238]: Test 1
                      - generic [ref=e239]: test@gmail.com
                - cell "TEST10002" [ref=e240]
                - cell "testtech2 .hrms.com" [ref=e241]:
                  - generic [ref=e242]:
                    - generic [ref=e243]: testtech2
                    - generic [ref=e244]: .hrms.com
                - cell "Shared DB" [ref=e245]
                - cell "Professional 50 seats" [ref=e252]:
                  - generic [ref=e253]: Professional
                  - generic [ref=e254]: 50 seats
                - cell "Active" [ref=e255]
                - cell "12/17/2026" [ref=e257]
                - cell [ref=e258]:
                  - generic [ref=e259]:
                    - button "View Details" [ref=e260] [cursor=pointer]
                    - button "Suspend Tenant" [ref=e264] [cursor=pointer]
                    - button "Archive Tenant" [ref=e267] [cursor=pointer]
              - row [ref=e271]:
                - cell "T Test Tech sivashankarrajendran13@gmail.com" [ref=e272]:
                  - generic [ref=e273]:
                    - generic [ref=e274]: T
                    - generic [ref=e275]:
                      - generic [ref=e276]: Test Tech
                      - generic [ref=e277]: sivashankarrajendran13@gmail.com
                - cell "TESTTECH0001" [ref=e278]
                - cell "testtech .hrms.com" [ref=e279]:
                  - generic [ref=e280]:
                    - generic [ref=e281]: testtech
                    - generic [ref=e282]: .hrms.com
                - cell "Shared DB" [ref=e283]
                - cell "Professional 50 seats" [ref=e290]:
                  - generic [ref=e291]: Professional
                  - generic [ref=e292]: 50 seats
                - cell "Active" [ref=e293]
                - cell "12/17/2026" [ref=e295]
                - cell [ref=e296]:
                  - generic [ref=e297]:
                    - button "View Details" [ref=e298] [cursor=pointer]
                    - button "Suspend Tenant" [ref=e302] [cursor=pointer]
                    - button "Archive Tenant" [ref=e305] [cursor=pointer]
          - generic [ref=e309]:
            - generic [ref=e310]:
              - text: Showing
              - strong [ref=e311]: "3"
              - text: of
              - strong [ref=e312]: "3"
              - text: tenants
            - generic [ref=e313]:
              - button [disabled] [ref=e314] [cursor=pointer]
              - generic [ref=e317]: Page 1 of 1
              - button [disabled] [ref=e318] [cursor=pointer]
        - generic [ref=e322]:
          - generic [ref=e323]:
            - generic [ref=e324]:
              - heading "Add New Tenant" [level=2] [ref=e325]
              - paragraph [ref=e326]: Provision a new enterprise tenant organization with database strategy
            - button [ref=e327]
          - generic [ref=e331]:
            - generic [ref=e332]: Company
            - generic [ref=e339]: Contact
            - generic [ref=e347]:
              - generic [ref=e348]: "3"
              - generic [ref=e349]: Admin
            - generic [ref=e352]:
              - generic [ref=e353]: "4"
              - generic [ref=e354]: Subscription & DB
            - generic [ref=e357]:
              - generic [ref=e358]: "5"
              - generic [ref=e359]: Modules
          - generic [ref=e360]:
            - heading "3. Initial Tenant Administrator Setup" [level=3] [ref=e361]
            - generic [ref=e362]:
              - generic [ref=e363]:
                - generic [ref=e364]: Tenant Admin Email
                - textbox [disabled] [ref=e365]: test@example.com
                - paragraph [ref=e366]: Uses the company email as the primary tenant administrator account
              - generic [ref=e367]:
                - generic [ref=e368]: Initial Password *
                - textbox "Min 6 characters" [ref=e369]
          - generic [ref=e370]:
            - generic [ref=e371]: Step 3 of 5
            - generic [ref=e372]:
              - button "Previous" [ref=e373] [cursor=pointer]
              - button "Next Step" [active] [ref=e374] [cursor=pointer]
```

# Test source

```ts
  49  | });
  50  | 
  51  | 
  52  | When('user selects dropdown to filter the  {string}', async ({}, tenantstatus) => {
  53  |   await tenantmanagementpage.selectAllstatus(tenantstatus)
  54  |   const allstatusvalue = await tenantmanagementpage.getAllstatus()
  55  |   console.log('Selected All status value is:' +allstatusvalue)
  56  |   const tablecolumns = await tenantmanagementpage.tenantlist.allTextContents()
  57  |   console.log('Tenant management table columns are:' +tablecolumns)
  58  | });
  59  | 
  60  | 
  61  | 
  62  | When('user validates the dropdown  {string}', async ({}, Alldbstrategies) => {
  63  |   await tenantmanagementpage.selectDbstatus(Alldbstrategies)
  64  |   const dbstatusvalue = await tenantmanagementpage.getDbstatus()
  65  |   console.log('Selected DB status value is:' +dbstatusvalue)
  66  |   const tablecolumns = await tenantmanagementpage.tenantlist.allTextContents()
  67  |   console.log('Tenant management table columns are:' +tablecolumns)
  68  | });
  69  | 
  70  | When('user clicks on Create new tenant button', async ({}) => {
  71  |  await tenantmanagementpage.clickNewtenant()
  72  |  const heading= await tenantmanagementpage.newtenant.textContent()
  73  |  console.log('Tenant management page heading is:' + heading)
  74  | });
  75  | 
  76  | Then('user enters the tenant details {string}', async ({}, tenantname) => {
  77  |   await tenantmanagementpage.enterTenantname(tenantname)
  78  | });
  79  | 
  80  | When('user enters the tenant code {string}', async ({}, tenantcode) => {
  81  |   await tenantmanagementpage.enterTenantcode(tenantcode)
  82  | });
  83  | 
  84  | Then('user enters the tenant domain {string}', async ({}, tenantdomain) => {
  85  |   await tenantmanagementpage.enterTenantdomain(tenantdomain)
  86  | });
  87  | 
  88  | When('user selects the industrytype {string}', async ({}, industrytype) => {
  89  |   await tenantmanagementpage.selectIndustrytype(industrytype)
  90  | });
  91  | 
  92  | Then('user selects the countrytype {string}', async ({}, countrytype) => {
  93  |   await tenantmanagementpage.selectCountrytype(countrytype)
  94  | });
  95  | 
  96  | 
  97  |  
  98  | Then('user selects the next step button and validates the tenant creation success message {string}', async ({}, arg) => {
  99  |   await tenantmanagementpage.clickNextstepbutton()
  100 |   if (arg.trim().toLowerCase() === 'failure') {
  101 |     await expect(tenantmanagementpage.errormessage).toBeVisible()
  102 |     const errormessage = await tenantmanagementpage.errormessage.textContent()
  103 |     console.log('Error message displayed:' + errormessage)
  104 |   } 
  105 |   else if (arg.trim().toLowerCase() === 'success') {
  106 |     await expect(tenantmanagementpage.tickgreencolourchange).toBeVisible()
  107 |     const successmessage = await tenantmanagementpage.tickgreencolourchange.textContent()
  108 |     console.log('Success message displayed:' + successmessage)
  109 |   }
  110 |   
  111 | });
  112 | 
  113 | Then('user enters the officialmail {string}', async ({}, officialmail) => {
  114 |   await tenantmanagementpage.enterTenantname("Test Tenant");
  115 |  await tenantmanagementpage.enterTenantcode("TT002");
  116 |  await tenantmanagementpage.enterTenantdomain("testtenant");
  117 |  await tenantmanagementpage.clickNextstepbutton();
  118 | await expect(tenantmanagementpage.officialmail).toBeVisible();
  119 | await tenantmanagementpage.enterOfficialmail(officialmail);
  120 |     await tenantmanagementpage.enterOfficialmail(officialmail)
  121 | });
  122 | 
  123 | When('user enters the officialphone {string}', async ({}, officialphone) => {
  124 |   await tenantmanagementpage.enterOfficialphone(officialphone)
  125 | });
  126 | 
  127 | Then('user selecyts the currencytype {string}', async ({}, currencytype) => {
  128 |  await tenantmanagementpage.selectCurrencytype(currencytype)
  129 | });
  130 | 
  131 | Then('user selects the timezone {string}', async ({}, timezone) => {
  132 |   await tenantmanagementpage.selectTimezone(timezone)
  133 | });
  134 | 
  135 | When('user selects the next step button and validates the second step content {string}', async ({}, arg) => {
  136 |     await tenantmanagementpage.clickNextstepbutton()
  137 |     if (arg.trim().toLowerCase() === 'failure') {
  138 |     await expect(tenantmanagementpage.errormessage).toBeVisible()
  139 |     const errormessage = await tenantmanagementpage.errormessage.textContent()
  140 |     console.log('Error message displayed:' + errormessage)
  141 |   } 
  142 |   else if (arg.trim().toLowerCase() === 'success') {
  143 |     await expect(tenantmanagementpage.adminStepHeading).toBeVisible();
  144 |     const successmessage = await tenantmanagementpage.adminStepHeading.textContent()
  145 |     console.log('Success message displayed:' + successmessage)
  146 |   }
  147 |     }
  148 | );
> 149 | 
      |                                              ^ ReferenceError: passworderror is not defined
  150 | 
  151 | When('use fills firstpage details content', async ({}) => {
  152 |  await tenantmanagementpage.enterfirststepdetails()
  153 | });
  154 | 
  155 | When('user  checks mailid field is  disabled', async ({}) => {
  156 |   await tenantmanagementpage.enterTenantname("Test Tenant");
  157 |  await tenantmanagementpage.enterTenantcode("TT002");
  158 |  await tenantmanagementpage.enterTenantdomain("testtenant");
  159 |  await tenantmanagementpage.clickNextstepbutton(); 
  160 |  await tenantmanagementpage.enterOfficialmail("test@example.com")
  161 |  await tenantmanagementpage.enterOfficialphone("1234567890")
  162 |  await tenantmanagementpage.clickNextstepbutton()
  163 |  //await expect(tenantmanagementpage.tenantmail).toBeDisabled()
  164 | });
  165 | 
  166 | Then('user enters the adminpassword {string}', async ({}, adminpassword) => {
  167 |   await tenantmanagementpage.entertenantpassword(adminpassword)
  168 | });
  169 | 
  170 | When('user selects  the next step button and validates the third step content {string}', async ({}, arg) => {
  171 |   await tenantmanagementpage.clickNextstepbutton()
  172 |     if (arg.trim().toLowerCase() === 'failure') {
  173 |     await expect(tenantmanagementpage.passworderror).toBeVisible()
  174 |     const errormessage = await tenantmanagementpage.passworderror.textContent()
  175 |     console.log('Error message displayed:' + passworderror)
  176 |   }
  177 |   else if (arg.trim().toLowerCase() === 'success') {
  178 |     await expect(tenantmanagementpage.subscriptionDbStepHeading).toBeVisible()
  179 |     const successmessage = await tenantmanagementpage.subscriptionDbStepHeading.textContent()
  180 |     console.log('Success message displayed:' + successmessage)
  181 |   }
  182 | });
  183 | 
  184 | 
```