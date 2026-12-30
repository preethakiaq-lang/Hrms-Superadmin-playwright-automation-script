# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Tenantmanagement.feature.spec.js >> HRMS super Admin panel Tenant management >> Verify Tenant management  fourth nextstep content
- Location: .features-gen\features\Tenantmanagement.feature.spec.js:104:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('rowgroup').nth(1).getByRole('row').filter({ hasText: 'TT003' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('rowgroup').nth(1).getByRole('row').filter({ hasText: 'TT003' }) with timeout 5000ms
  - waiting for getByRole('rowgroup').nth(1).getByRole('row').filter({ hasText: 'TT003' })

```

```yaml
- region "Notifications Alt+T":
  - img
  - text: Tenant with code TT002, email test@example.com, or name Test Tenant already exists
  - button "close"
  - progressbar "notification timer"
- navigation:
  - button "Toggle Sidebar"
  - text: HRMS Platform Super Admin
  - textbox "Search tenants, subscriptions, modules..."
  - text: Cluster Healthy
  - button "Notifications"
  - button "S superadmin@hrms.com Root Administrator"
- complementary:
  - text: Super Admin Platform Console
  - textbox "Search navigation..."
  - link "Global Dashboard":
    - /url: /dashboard
  - link "Tenant Management":
    - /url: /tenant
  - button "Users & Roles"
  - link "Subscription & Billing":
    - /url: /subscription_billing
  - link "Notification Templates":
    - /url: /notification_templates
  - link "Analytics & Reports":
    - /url: /analytics_reports
  - link "Support & Feedback":
    - /url: /support_feedback
  - text: Services Online 13/13
- heading "Tenant & Organization Management" [level=1]
- paragraph: Manage multi-tenant isolation strategies, database provisioning, and enterprise plans
- button "Add New Tenant"
- paragraph: Total Tenants
- heading "5" [level=3]
- paragraph: Registered Organizations
- paragraph: Active Tenants
- heading "3" [level=3]
- paragraph: Operational Instances
- paragraph: Dedicated DBs
- heading "1" [level=3]
- paragraph: Separate Tenant Databases
- paragraph: Total Licenses
- heading "210" [level=3]
- paragraph: Allocated User Seats
- textbox "Search tenant name, code, domain, email..."
- combobox:
  - option "All Statuses" [selected]
  - option "Active"
  - option "Suspended / Inactive"
- combobox:
  - option "All DB Strategies" [selected]
  - option "Shared Database"
  - option "Dedicated Database"
- table:
  - rowgroup:
    - row "Organization Tenant Code Domain Database Strategy Plan & Licenses Status Created Date Actions":
      - columnheader "Organization"
      - columnheader "Tenant Code"
      - columnheader "Domain"
      - columnheader "Database Strategy"
      - columnheader "Plan & Licenses"
      - columnheader "Status"
      - columnheader "Created Date"
      - columnheader "Actions"
  - rowgroup:
    - row "T Test Tenant test@example.com TT002 testtenant .hrms.com Shared DB Professional 10 seats Active 12/23/2026":
      - cell "T Test Tenant test@example.com"
      - cell "TT002"
      - cell "testtenant .hrms.com"
      - cell "Shared DB"
      - cell "Professional 10 seats"
      - cell "Active"
      - cell "12/23/2026"
      - cell:
        - button "View Details"
        - button "Suspend Tenant"
        - button "Archive Tenant"
    - row "Z zczvczxv preetha.kiaq@gmail.com XVCXV vxvx .hrms.com Dedicated DB Professional 50 seats Suspended 12/23/2026":
      - cell "Z zczvczxv preetha.kiaq@gmail.com"
      - cell "XVCXV"
      - cell "vxvx .hrms.com"
      - cell "Dedicated DB"
      - cell "Professional 50 seats"
      - cell "Suspended"
      - cell "12/23/2026"
      - cell:
        - button "View Details"
        - button "Activate Tenant"
        - button "Archive Tenant"
    - row "C company office@gmail.com 12345 hr .hrms.com Shared DB Business 50 seats Suspended 12/22/2026":
      - cell "C company office@gmail.com"
      - cell "12345"
      - cell "hr .hrms.com"
      - cell "Shared DB"
      - cell "Business 50 seats"
      - cell "Suspended"
      - cell "12/22/2026"
      - cell:
        - button "View Details"
        - button "Activate Tenant"
        - button "Archive Tenant"
    - row "T Test 1 test@gmail.com TEST10002 testtech2 .hrms.com Shared DB Professional 50 seats Active 12/17/2026":
      - cell "T Test 1 test@gmail.com"
      - cell "TEST10002"
      - cell "testtech2 .hrms.com"
      - cell "Shared DB"
      - cell "Professional 50 seats"
      - cell "Active"
      - cell "12/17/2026"
      - cell:
        - button "View Details"
        - button "Suspend Tenant"
        - button "Archive Tenant"
    - row "T Test Tech sivashankarrajendran13@gmail.com TESTTECH0001 testtech .hrms.com Shared DB Professional 50 seats Active 12/17/2026":
      - cell "T Test Tech sivashankarrajendran13@gmail.com"
      - cell "TESTTECH0001"
      - cell "testtech .hrms.com"
      - cell "Shared DB"
      - cell "Professional 50 seats"
      - cell "Active"
      - cell "12/17/2026"
      - cell:
        - button "View Details"
        - button "Suspend Tenant"
        - button "Archive Tenant"
- text: Showing
- strong: "5"
- text: of
- strong: "5"
- text: tenants
- button [disabled]
- text: Page 1 of 1
- button [disabled]
- heading "Add New Tenant" [level=2]
- paragraph: Provision a new enterprise tenant organization with database strategy
- button
- text: Company Contact Admin Subscription & DB 5 Modules
- heading "5. Module & Feature Permissions" [level=3]
- paragraph: "Select which functional HRMS modules are enabled for this tenant organization:"
- button "Core HR"
- button "Recruitment"
- button "Onboarding"
- button "Attendance"
- button "Leave Management"
- button "Timesheet"
- button "Payroll"
- button "Performance"
- button "Learning & Development"
- button "Asset Management"
- button "Document Management"
- button "HelpDesk"
- text: "Provisioning Summary: Organization:"
- strong: Test Tenant
- text: "(TT002) Database Strategy: Shared Database Isolation Plan:"
- strong: Professional
- text: "• Licenses:"
- strong: "10"
- text: Step 5 of 5
- button "Previous"
- button "Provision Tenant"
```

# Test source

```ts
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
> 186 |  await tenantmanagementpage.enterTenantcode("TT002");
      |                                                      ^ Error: expect(locator).toBeVisible() failed
  187 |  await tenantmanagementpage.enterTenantdomain("testtenant");
  188 |  await tenantmanagementpage.clickNextstepbutton(); 
  189 |  await tenantmanagementpage.enterOfficialmail("test@example.com")
  190 |  await tenantmanagementpage.enterOfficialphone("1234567890")
  191 |  await tenantmanagementpage.clickNextstepbutton()
  192 | await tenantmanagementpage.entertenantpassword("Admin@123")
  193 | await tenantmanagementpage.clickNextstepbutton()
  194 |  //await tenantmanagementpage.clickDatabasestrategy()
  195 | });
  196 | 
  197 | Then('user selects the subscriptiondb  in subscription plan', async ({}) => {
  198 |  await tenantmanagementpage.selectSubscriptionplan('Professional ($49/seat)')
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
  210 |   await tenantmanagementpage.clickNextstepbutton()
  211 |   await tenantmanagementpage.clickModulesfeatures()
  212 | });
  213 | 
  214 | Then('user clicks the povision tenant button and validates tenant created successfully', async ({}) => {
  215 | await tenantmanagementpage.clickProvisiontenantbutton();
  216 | const createdTenant = tenantmanagementpage.tenantRows.filter({hasText: "TT003",});
  217 | await expect(createdTenant).toBeVisible();
  218 | });
  219 | 
```