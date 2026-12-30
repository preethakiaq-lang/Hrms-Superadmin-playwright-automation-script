# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Tenantmanagement.feature.spec.js >> HRMS super Admin panel Tenant management >> Verify Tenant management  second nextstep content >> Example #3
- Location: .features-gen\features\Tenantmanagement.feature.spec.js:77:9

# Error details

```
TypeError: tenantmanagementpage.officialmail is not a function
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
          - button "Add New Tenant" [active] [ref=e119] [cursor=pointer]
        - generic [ref=e122]:
          - generic [ref=e124]:
            - paragraph [ref=e125]: Total Tenants
            - heading "3" [level=3] [ref=e126]
            - paragraph [ref=e127]: Registered Organizations
          - generic [ref=e134]:
            - paragraph [ref=e135]: Active Tenants
            - heading "2" [level=3] [ref=e136]
            - paragraph [ref=e137]: Operational Instances
          - generic [ref=e143]:
            - paragraph [ref=e144]: Dedicated DBs
            - heading "0" [level=3] [ref=e145]
            - paragraph [ref=e146]: Separate Tenant Databases
          - generic [ref=e152]:
            - paragraph [ref=e153]: Total Licenses
            - heading "150" [level=3] [ref=e154]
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
                - cell "C company office@gmail.com" [ref=e186]:
                  - generic [ref=e187]:
                    - generic [ref=e188]: C
                    - generic [ref=e189]:
                      - generic [ref=e190]: company
                      - generic [ref=e191]: office@gmail.com
                - cell "12345" [ref=e192]
                - cell "hr .hrms.com" [ref=e193]:
                  - generic [ref=e194]:
                    - generic [ref=e195]: hr
                    - generic [ref=e196]: .hrms.com
                - cell "Shared DB" [ref=e197]
                - cell "Business 50 seats" [ref=e204]:
                  - generic [ref=e205]: Business
                  - generic [ref=e206]: 50 seats
                - cell "Suspended" [ref=e207]
                - cell "12/22/2026" [ref=e209]
                - cell [ref=e210]:
                  - generic [ref=e211]:
                    - button "View Details" [ref=e212] [cursor=pointer]
                    - button "Activate Tenant" [ref=e216] [cursor=pointer]
                    - button "Archive Tenant" [ref=e219] [cursor=pointer]
              - row [ref=e223]:
                - cell "T Test 1 test@gmail.com" [ref=e224]:
                  - generic [ref=e225]:
                    - generic [ref=e226]: T
                    - generic [ref=e227]:
                      - generic [ref=e228]: Test 1
                      - generic [ref=e229]: test@gmail.com
                - cell "TEST10002" [ref=e230]
                - cell "testtech2 .hrms.com" [ref=e231]:
                  - generic [ref=e232]:
                    - generic [ref=e233]: testtech2
                    - generic [ref=e234]: .hrms.com
                - cell "Shared DB" [ref=e235]
                - cell "Professional 50 seats" [ref=e242]:
                  - generic [ref=e243]: Professional
                  - generic [ref=e244]: 50 seats
                - cell "Active" [ref=e245]
                - cell "12/17/2026" [ref=e247]
                - cell [ref=e248]:
                  - generic [ref=e249]:
                    - button "View Details" [ref=e250] [cursor=pointer]
                    - button "Suspend Tenant" [ref=e254] [cursor=pointer]
                    - button "Archive Tenant" [ref=e257] [cursor=pointer]
              - row [ref=e261]:
                - cell "T Test Tech sivashankarrajendran13@gmail.com" [ref=e262]:
                  - generic [ref=e263]:
                    - generic [ref=e264]: T
                    - generic [ref=e265]:
                      - generic [ref=e266]: Test Tech
                      - generic [ref=e267]: sivashankarrajendran13@gmail.com
                - cell "TESTTECH0001" [ref=e268]
                - cell "testtech .hrms.com" [ref=e269]:
                  - generic [ref=e270]:
                    - generic [ref=e271]: testtech
                    - generic [ref=e272]: .hrms.com
                - cell "Shared DB" [ref=e273]
                - cell "Professional 50 seats" [ref=e280]:
                  - generic [ref=e281]: Professional
                  - generic [ref=e282]: 50 seats
                - cell "Active" [ref=e283]
                - cell "12/17/2026" [ref=e285]
                - cell [ref=e286]:
                  - generic [ref=e287]:
                    - button "View Details" [ref=e288] [cursor=pointer]
                    - button "Suspend Tenant" [ref=e292] [cursor=pointer]
                    - button "Archive Tenant" [ref=e295] [cursor=pointer]
          - generic [ref=e299]:
            - generic [ref=e300]:
              - text: Showing
              - strong [ref=e301]: "3"
              - text: of
              - strong [ref=e302]: "3"
              - text: tenants
            - generic [ref=e303]:
              - button [disabled] [ref=e304] [cursor=pointer]
              - generic [ref=e307]: Page 1 of 1
              - button [disabled] [ref=e308] [cursor=pointer]
        - generic [ref=e312]:
          - generic [ref=e313]:
            - generic [ref=e314]:
              - heading "Add New Tenant" [level=2] [ref=e315]
              - paragraph [ref=e316]: Provision a new enterprise tenant organization with database strategy
            - button [ref=e317]
          - generic [ref=e321]:
            - generic [ref=e323]:
              - generic [ref=e324]: "1"
              - generic [ref=e325]: Company
            - generic [ref=e328]:
              - generic [ref=e329]: "2"
              - generic [ref=e330]: Contact
            - generic [ref=e333]:
              - generic [ref=e334]: "3"
              - generic [ref=e335]: Admin
            - generic [ref=e338]:
              - generic [ref=e339]: "4"
              - generic [ref=e340]: Subscription & DB
            - generic [ref=e343]:
              - generic [ref=e344]: "5"
              - generic [ref=e345]: Modules
          - generic [ref=e346]:
            - heading "1. Company Information" [level=3] [ref=e347]
            - generic [ref=e348]:
              - generic [ref=e349]:
                - generic [ref=e350]: Company Legal Name *
                - textbox "e.g. Acme Global Inc." [ref=e351]
              - generic [ref=e352]:
                - generic [ref=e353]: Tenant Code (Identifier) *
                - textbox "e.g. ACME" [ref=e354]
              - generic [ref=e355]:
                - generic [ref=e356]: Domain / Subdomain *
                - generic [ref=e357]:
                  - textbox "acme" [ref=e358]
                  - generic [ref=e359]: .hrms.com
              - generic [ref=e360]:
                - generic [ref=e361]: Industry
                - combobox [ref=e362]:
                  - option "Technology & Software" [selected]
                  - option "Finance & Banking"
                  - option "Healthcare & Pharma"
                  - option "Manufacturing"
                  - option "Retail & E-commerce"
                  - option "Professional Services"
              - generic [ref=e363]:
                - generic [ref=e364]: Country
                - combobox [ref=e365]:
                  - option "United States" [selected]
                  - option "India"
                  - option "United Kingdom"
                  - option "Canada"
                  - option "Australia"
                  - option "Singapore"
                  - option "United Arab Emirates"
          - generic [ref=e366]:
            - generic [ref=e367]: Step 1 of 5
            - button "Next Step" [ref=e369] [cursor=pointer]
```

# Test source

```ts
  14  | Given('user navigates to Tenant management page', async ({}) => {
  15  |     await tenantmanagementpage.clickTenantmanagement();
  16  |     await expect(tenantmanagementpage.tenantmanagementheadinbg).toBeVisible();
  17  |     const heading= await tenantmanagementpage.tenantmanagementheadinbg.textContent()
  18  |     console.log('Tenant management page heading is:' + heading)
  19  | });
  20  |   
  21  | Then('user validates the Tenant management page content', async ({}) => {
  22  |   await expect(tenantmanagementpage.tenantsummaycards).toBeVisible();
  23  |   const summarycards = await tenantmanagementpage.tenantsummaycards.textContent
  24  |   console.log('summaycards of tenant management:' +summarycards)
  25  | });
  26  | 
  27  | When('user should see Tenant management table with all columns', async ({}) => {  // Step: When user should see Tenant management table with all columns
  28  |  await expect(tenantmanagementpage.tenantlist).toBeVisible();   
  29  |  const tablecolumns = await tenantmanagementpage.tenantlist.textContent()
  30  |  console.log('Tenant management table columns are:' +tablecolumns)
  31  | });
  32  | 
  33  | 
  34  | Then('user validates summary cards count with table count', async ({}) => {
  35  |   const cardCountText = await tenantmanagementpage.cardCountText.innerText();
  36  | expect(cardCountText).toMatch(/^\d+$/);
  37  | await expect(tenantmanagementpage.tenantRows).toHaveCount(Number(cardCountText));
  38  | });
  39  | 
  40  | 
  41  | 
  42  | Then('user validates the searched tenant details in the table {string}', async ({}, searchtenant) => {
  43  |   await tenantmanagementpage.enterSearchtenant(searchtenant)
  44  |   await expect(tenantmanagementpage.searchtenant).toHaveValue(searchtenant)
  45  |   const searchvalue = await tenantmanagementpage.getSearchtenant()
  46  |   console.log('Searched tenant value is:' +searchvalue)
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
> 114 |   await tenantmanagementpage.officialmail(officialmail)
      |                              ^ TypeError: tenantmanagementpage.officialmail is not a function
  115 | });
  116 | 
  117 | When('user enters the officialphone {string}', async ({}, officialphone) => {
  118 |   await tenantmanagementpage.officialcontact(officialphone)
  119 | });
  120 | 
  121 | Then('user selecyts the currencytype {string}', async ({}, currencytype) => {
  122 |  await tenantmanagementpage.selectCurrencytype(currencytype)
  123 | });
  124 | 
  125 | Then('user selects the timezone {string}', async ({}, timezone) => {
  126 |   await tenantmanagementpage.selectTimezone(timezone)
  127 | });
  128 | 
  129 | When('user selects the next step button and validates the second step content {string}', async ({}, arg) => {
  130 |     await tenantmanagementpage.clickNextstepbutton()
  131 |     if (arg.trim().toLowerCase() === 'failure') {
  132 |     await expect(tenantmanagementpage.errormessage).toBeVisible()
  133 |     const errormessage = await tenantmanagementpage.errormessage.textContent()
  134 |     console.log('Error message displayed:' + errormessage)
  135 |   } 
  136 |   else if (arg.trim().toLowerCase() === 'success') {
  137 |     await expect(tenantmanagementpage.tickgreencolourchange).toBeVisible()
  138 |     const successmessage = await tenantmanagementpage.tickgreencolourchange.textContent()
  139 |     console.log('Success message displayed:' + successmessage)
  140 |   }
  141 |     }
  142 | );
  143 | 
  144 | 
```