# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Tenantmanagement.feature.spec.js >> HRMS super Admin panel Tenant management >> Verify Tenant management  fourth nextstep content
- Location: .features-gen\features\Tenantmanagement.feature.spec.js:104:7

# Error details

```
TypeError: tenantmanagementpage.clickDatabasestrategy is not a function
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - region "Notifications Alt+T":
    - alert [ref=e4]:
      - text: Welcome back, Super Admin!
      - button "close" [ref=e8] [cursor=pointer]
      - progressbar "notification timer" [ref=e13]
  - generic [ref=e14]:
    - navigation [ref=e15]:
      - generic [ref=e16]:
        - generic [ref=e17]:
          - button "Toggle Sidebar" [ref=e18] [cursor=pointer]
          - generic [ref=e20]:
            - generic [ref=e21]: HRMS
            - generic [ref=e22]: Platform Super Admin
        - textbox "Search tenants, subscriptions, modules..." [ref=e27]
        - generic [ref=e28]:
          - generic [ref=e29]: Cluster Healthy
          - button "Notifications" [ref=e32] [cursor=pointer]
          - button "S superadmin@hrms.com Root Administrator" [ref=e37] [cursor=pointer]:
            - generic [ref=e38]: S
            - generic [ref=e39]:
              - generic [ref=e40]: superadmin@hrms.com
              - generic [ref=e41]: Root Administrator
    - generic [ref=e44]:
      - complementary [ref=e46]:
        - generic [ref=e47]:
          - generic [ref=e53]:
            - generic [ref=e54]: Super Admin
            - generic [ref=e55]: Platform Console
          - textbox "Search navigation..." [ref=e61]
        - generic [ref=e62]:
          - link "Global Dashboard" [ref=e63] [cursor=pointer]:
            - /url: /dashboard
          - link "Tenant Management" [ref=e70] [cursor=pointer]:
            - /url: /tenant
          - button "Users & Roles" [ref=e77] [cursor=pointer]
          - link "Subscription & Billing" [ref=e87] [cursor=pointer]:
            - /url: /subscription_billing
          - link "Notification Templates" [ref=e93] [cursor=pointer]:
            - /url: /notification_templates
          - link "Analytics & Reports" [ref=e98] [cursor=pointer]:
            - /url: /analytics_reports
          - link "Support & Feedback" [ref=e102] [cursor=pointer]:
            - /url: /support_feedback
        - generic [ref=e108]:
          - generic [ref=e109]: Services Online
          - generic [ref=e112]: 13/13
      - generic [ref=e114]:
        - generic [ref=e115]:
          - generic [ref=e116]:
            - heading "Tenant & Organization Management" [level=1] [ref=e117]
            - paragraph [ref=e118]: Manage multi-tenant isolation strategies, database provisioning, and enterprise plans
          - button "Add New Tenant" [ref=e119] [cursor=pointer]
        - generic [ref=e122]:
          - generic [ref=e124]:
            - paragraph [ref=e125]: Total Tenants
            - heading "4" [level=3] [ref=e126]
            - paragraph [ref=e127]: Registered Organizations
          - generic [ref=e134]:
            - paragraph [ref=e135]: Active Tenants
            - heading "2" [level=3] [ref=e136]
            - paragraph [ref=e137]: Operational Instances
          - generic [ref=e143]:
            - paragraph [ref=e144]: Dedicated DBs
            - heading "1" [level=3] [ref=e145]
            - paragraph [ref=e146]: Separate Tenant Databases
          - generic [ref=e152]:
            - paragraph [ref=e153]: Total Licenses
            - heading "200" [level=3] [ref=e154]
            - paragraph [ref=e155]: Allocated User Seats
        - generic [ref=e162]:
          - textbox "Search tenant name, code, domain, email..." [ref=e167]
          - generic [ref=e168]:
            - combobox [ref=e169] [cursor=pointer]:
              - option "All Statuses" [selected]
              - option "Active"
              - option "Suspended / Inactive"
            - combobox [ref=e170] [cursor=pointer]:
              - option "All DB Strategies" [selected]
              - option "Shared Database"
              - option "Dedicated Database"
        - generic [ref=e171]:
          - table [ref=e173]:
            - rowgroup [ref=e174]:
              - row [ref=e175]:
                - columnheader "Organization" [ref=e176]
                - columnheader "Tenant Code" [ref=e177]
                - columnheader "Domain" [ref=e178]
                - columnheader "Database Strategy" [ref=e179]
                - columnheader "Plan & Licenses" [ref=e180]
                - columnheader "Status" [ref=e181]
                - columnheader "Created Date" [ref=e182]
                - columnheader "Actions" [ref=e183]
            - rowgroup [ref=e184]:
              - row [ref=e185]:
                - cell "Z zczvczxv preetha.kiaq@gmail.com" [ref=e186]:
                  - generic [ref=e187]:
                    - generic [ref=e188]: Z
                    - generic [ref=e189]:
                      - generic [ref=e190]: zczvczxv
                      - generic [ref=e191]: preetha.kiaq@gmail.com
                - cell "XVCXV" [ref=e192]
                - cell "vxvx .hrms.com" [ref=e193]:
                  - generic [ref=e194]:
                    - generic [ref=e195]: vxvx
                    - generic [ref=e196]: .hrms.com
                - cell "Dedicated DB" [ref=e197]
                - cell "Professional 50 seats" [ref=e203]:
                  - generic [ref=e204]: Professional
                  - generic [ref=e205]: 50 seats
                - cell "Suspended" [ref=e206]
                - cell "12/23/2026" [ref=e208]
                - cell [ref=e209]:
                  - generic [ref=e210]:
                    - button "View Details" [ref=e211] [cursor=pointer]
                    - button "Activate Tenant" [ref=e215] [cursor=pointer]
                    - button "Archive Tenant" [ref=e218] [cursor=pointer]
              - row [ref=e222]:
                - cell "C company office@gmail.com" [ref=e223]:
                  - generic [ref=e224]:
                    - generic [ref=e225]: C
                    - generic [ref=e226]:
                      - generic [ref=e227]: company
                      - generic [ref=e228]: office@gmail.com
                - cell "12345" [ref=e229]
                - cell "hr .hrms.com" [ref=e230]:
                  - generic [ref=e231]:
                    - generic [ref=e232]: hr
                    - generic [ref=e233]: .hrms.com
                - cell "Shared DB" [ref=e234]
                - cell "Business 50 seats" [ref=e241]:
                  - generic [ref=e242]: Business
                  - generic [ref=e243]: 50 seats
                - cell "Suspended" [ref=e244]
                - cell "12/22/2026" [ref=e246]
                - cell [ref=e247]:
                  - generic [ref=e248]:
                    - button "View Details" [ref=e249] [cursor=pointer]
                    - button "Activate Tenant" [ref=e253] [cursor=pointer]
                    - button "Archive Tenant" [ref=e256] [cursor=pointer]
              - row [ref=e260]:
                - cell "T Test 1 test@gmail.com" [ref=e261]:
                  - generic [ref=e262]:
                    - generic [ref=e263]: T
                    - generic [ref=e264]:
                      - generic [ref=e265]: Test 1
                      - generic [ref=e266]: test@gmail.com
                - cell "TEST10002" [ref=e267]
                - cell "testtech2 .hrms.com" [ref=e268]:
                  - generic [ref=e269]:
                    - generic [ref=e270]: testtech2
                    - generic [ref=e271]: .hrms.com
                - cell "Shared DB" [ref=e272]
                - cell "Professional 50 seats" [ref=e279]:
                  - generic [ref=e280]: Professional
                  - generic [ref=e281]: 50 seats
                - cell "Active" [ref=e282]
                - cell "12/17/2026" [ref=e284]
                - cell [ref=e285]:
                  - generic [ref=e286]:
                    - button "View Details" [ref=e287] [cursor=pointer]
                    - button "Suspend Tenant" [ref=e291] [cursor=pointer]
                    - button "Archive Tenant" [ref=e294] [cursor=pointer]
              - row [ref=e298]:
                - cell "T Test Tech sivashankarrajendran13@gmail.com" [ref=e299]:
                  - generic [ref=e300]:
                    - generic [ref=e301]: T
                    - generic [ref=e302]:
                      - generic [ref=e303]: Test Tech
                      - generic [ref=e304]: sivashankarrajendran13@gmail.com
                - cell "TESTTECH0001" [ref=e305]
                - cell "testtech .hrms.com" [ref=e306]:
                  - generic [ref=e307]:
                    - generic [ref=e308]: testtech
                    - generic [ref=e309]: .hrms.com
                - cell "Shared DB" [ref=e310]
                - cell "Professional 50 seats" [ref=e317]:
                  - generic [ref=e318]: Professional
                  - generic [ref=e319]: 50 seats
                - cell "Active" [ref=e320]
                - cell "12/17/2026" [ref=e322]
                - cell [ref=e323]:
                  - generic [ref=e324]:
                    - button "View Details" [ref=e325] [cursor=pointer]
                    - button "Suspend Tenant" [ref=e329] [cursor=pointer]
                    - button "Archive Tenant" [ref=e332] [cursor=pointer]
          - generic [ref=e336]:
            - generic [ref=e337]:
              - text: Showing
              - strong [ref=e338]: "4"
              - text: of
              - strong [ref=e339]: "4"
              - text: tenants
            - generic [ref=e340]:
              - button [disabled] [ref=e341] [cursor=pointer]
              - generic [ref=e344]: Page 1 of 1
              - button [disabled] [ref=e345] [cursor=pointer]
        - generic [ref=e349]:
          - generic [ref=e350]:
            - generic [ref=e351]:
              - heading "Add New Tenant" [level=2] [ref=e352]
              - paragraph [ref=e353]: Provision a new enterprise tenant organization with database strategy
            - button [ref=e354]
          - generic [ref=e358]:
            - generic [ref=e359]: Company
            - generic [ref=e366]: Contact
            - generic [ref=e373]: Admin
            - generic [ref=e381]:
              - generic [ref=e382]: "4"
              - generic [ref=e383]: Subscription & DB
            - generic [ref=e386]:
              - generic [ref=e387]: "5"
              - generic [ref=e388]: Modules
          - generic [ref=e389]:
            - heading "4. Multi-Tenant Database Strategy & Subscription" [level=3] [ref=e390]
            - generic [ref=e391]:
              - generic [ref=e392]: Select Database Strategy *
              - generic [ref=e393]:
                - generic [ref=e394] [cursor=pointer]:
                  - heading "Shared Database (Standard)" [level=4] [ref=e400]
                  - paragraph [ref=e401]:
                    - text: Uses the platform shared PostgreSQL database with secure row-level isolation via
                    - code [ref=e402]: tenant_id
                    - text: .
                  - generic [ref=e403]: ✓ Cost-efficient • Instant Provisioning
                - generic [ref=e404] [cursor=pointer]:
                  - heading "Separate Dedicated Database" [level=4] [ref=e409]
                  - paragraph [ref=e410]: Provisions an isolated PostgreSQL database with dedicated schema, connection pool, and independent data storage.
                  - generic [ref=e411]: ✓ Maximum Data Isolation • Enterprise Grade
            - generic [ref=e412]:
              - generic [ref=e413]:
                - generic [ref=e414]: Plan
                - combobox [ref=e415]:
                  - option "Professional ($49/seat)" [selected]
                  - option "Business ($79/seat)"
                  - option "Enterprise ($129/seat)"
                  - option "14-Day Free Trial"
              - generic [ref=e416]:
                - generic [ref=e417]: Billing Cycle
                - combobox [ref=e418]:
                  - option "Monthly" [selected]
                  - option "Yearly (20% Discount)"
              - generic [ref=e419]:
                - generic [ref=e420]: Employee Licenses
                - spinbutton [ref=e421]: "50"
          - generic [ref=e422]:
            - generic [ref=e423]: Step 4 of 5
            - generic [ref=e424]:
              - button "Previous" [ref=e425] [cursor=pointer]
              - button "Next Step" [active] [ref=e426] [cursor=pointer]
```

# Test source

```ts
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
  149 | 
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
  175 |     console.log('Error message displayed:' + errormessage)
  176 |   }
  177 |   else if (arg.trim().toLowerCase() === 'success') {
  178 |     await expect(tenantmanagementpage.subscriptionDbStepHeading).toBeVisible()
  179 |     const successmessage = await tenantmanagementpage.subscriptionDbStepHeading.textContent()
  180 |     console.log('Success message displayed:' + successmessage)
  181 |   }
  182 | });
  183 | 
  184 | When('user selects the database type in subscription plan', async ({}) => {
  185 |   await tenantmanagementpage.enterTenantname("Test Tenant");
  186 |  await tenantmanagementpage.enterTenantcode("TT002");
  187 |  await tenantmanagementpage.enterTenantdomain("testtenant");
  188 |  await tenantmanagementpage.clickNextstepbutton(); 
  189 |  await tenantmanagementpage.enterOfficialmail("test@example.com")
  190 |  await tenantmanagementpage.enterOfficialphone("1234567890")
  191 |  await tenantmanagementpage.clickNextstepbutton()
  192 | await tenantmanagementpage.entertenantpassword("Admin@123")
  193 | await tenantmanagementpage.clickNextstepbutton()
> 194 |  await tenantmanagementpage.clickDatabasestrategy()
      |                             ^ TypeError: tenantmanagementpage.clickDatabasestrategy is not a function
  195 | });
  196 | 
  197 | Then('user selects the subscriptiondb  in subscription plan', async ({}) => {
  198 |  await tenantmanagementpage.selectSubscriptionplan('Standard')
  199 | });
  200 | 
  201 | When('user selects the billing cycle  in subscription plan', async ({}) => {
  202 |  await tenantmanagementpage.selectBillingcycle('Monthly')
  203 | });
  204 | 
  205 | When('user enters the employeelicense number in subscription plan', async ({}) => {
  206 |   await tenantmanagementpage.enterEmployeelicense('10')
  207 | });
  208 | 
  209 | When('user selects the modules and features in subsciption plan', async ({}) => {
  210 |   await tenantmanagementpage.clickModulesfeatures()
  211 | });
  212 | 
  213 | Then('user clicks the povision tenant button and validates tenant created successfully', async ({}) => {
  214 |  await tenantmanagementpage.clickProvisiontenantbutton()
  215 |  await expect(tenantmanagementpage.successtoastmessage).toBeVisible()
  216 |  const successmessage = await tenantmanagementpage.successtoastmessage.textContent()
  217 |  console.log('Success message displayed:' + successmessage)
  218 | });
  219 | 
```