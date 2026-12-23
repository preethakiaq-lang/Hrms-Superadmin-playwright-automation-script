# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Tenantmanagement.feature.spec.js >> HRMS super Admin panel Tenant management >> Verify Tenant management  third nextstep content >> Example #1
- Location: .features-gen\features\Tenantmanagement.feature.spec.js:88:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('alert').filter({ hasText: /Please fill in/ }).first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('alert').filter({ hasText: /Please fill in/ }).first() with timeout 5000ms
  - waiting for getByRole('alert').filter({ hasText: /Please fill in/ }).first()

```

```yaml
- region "Notifications Alt+T"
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
- heading "3" [level=3]
- paragraph: Registered Organizations
- paragraph: Active Tenants
- heading "2" [level=3]
- paragraph: Operational Instances
- paragraph: Dedicated DBs
- heading "0" [level=3]
- paragraph: Separate Tenant Databases
- paragraph: Total Licenses
- heading "150" [level=3]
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
- strong: "3"
- text: of
- strong: "3"
- text: tenants
- button [disabled]
- text: Page 1 of 1
- button [disabled]
- heading "Add New Tenant" [level=2]
- paragraph: Provision a new enterprise tenant organization with database strategy
- button
- text: Company Contact 3 Admin 4 Subscription & DB 5 Modules
- heading "3. Initial Tenant Administrator Setup" [level=3]
- text: Tenant Admin Email
- textbox [disabled]: test@example.com
- paragraph: Uses the company email as the primary tenant administrator account
- text: Initial Password *
- textbox "Min 6 characters"
- text: Step 3 of 5
- button "Previous"
- button "Next Step"
```

# Test source

```ts
  47  |   const tablecolumns = await tenantmanagementpage.tenantlist.allTextContents()
  48  |   console.log('Tenant management table columns are:' +tablecolumns)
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
> 147 |     }
      |                                                                            ^ Error: expect(locator).toBeVisible() failed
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
  173 |     await expect(tenantmanagementpage.errormessage).toBeVisible()
  174 |     const errormessage = await tenantmanagementpage.errormessage.textContent()
  175 |     console.log('Error message displayed:' + errormessage)
  176 |   }
  177 |   else if (arg.trim().toLowerCase() === 'success') {
  178 |     await expect(tenantmanagementpage.tickgreencolourchange).toBeVisible()
  179 |     const successmessage = await tenantmanagementpage.tickgreencolourchange.textContent()
  180 |     console.log('Success message displayed:' + successmessage)
  181 |   }
  182 | });
  183 | 
  184 | 
```