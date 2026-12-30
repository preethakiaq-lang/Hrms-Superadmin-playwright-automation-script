# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Tenantmanagement.feature.spec.js >> HRMS super Admin panel Tenant management >> Creating new tenant management >> Example #2
- Location: .features-gen\features\Tenantmanagement.feature.spec.js:37:9

# Error details

```
Error: toBeVisible can be only used with Locator object, was called with undefined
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
        - text: Please fill in Company Name, Tenant Code, and Domain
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
            - generic [ref=e333]:
              - generic [ref=e334]: "1"
              - generic [ref=e335]: Company
            - generic [ref=e338]:
              - generic [ref=e339]: "2"
              - generic [ref=e340]: Contact
            - generic [ref=e343]:
              - generic [ref=e344]: "3"
              - generic [ref=e345]: Admin
            - generic [ref=e348]:
              - generic [ref=e349]: "4"
              - generic [ref=e350]: Subscription & DB
            - generic [ref=e353]:
              - generic [ref=e354]: "5"
              - generic [ref=e355]: Modules
          - generic [ref=e356]:
            - heading "1. Company Information" [level=3] [ref=e357]
            - generic [ref=e358]:
              - generic [ref=e359]:
                - generic [ref=e360]: Company Legal Name *
                - textbox "e.g. Acme Global Inc." [ref=e361]: cliq
              - generic [ref=e362]:
                - generic [ref=e363]: Tenant Code (Identifier) *
                - textbox "e.g. ACME" [ref=e364]
              - generic [ref=e365]:
                - generic [ref=e366]: Domain / Subdomain *
                - generic [ref=e367]:
                  - textbox "acme" [ref=e368]: testtenant.com
                  - generic [ref=e369]: .hrms.com
              - generic [ref=e370]:
                - generic [ref=e371]: Industry
                - combobox [ref=e372]:
                  - option "Technology & Software" [selected]
                  - option "Finance & Banking"
                  - option "Healthcare & Pharma"
                  - option "Manufacturing"
                  - option "Retail & E-commerce"
                  - option "Professional Services"
              - generic [ref=e373]:
                - generic [ref=e374]: Country
                - combobox [ref=e375]:
                  - option "United States" [selected]
                  - option "India"
                  - option "United Kingdom"
                  - option "Canada"
                  - option "Australia"
                  - option "Singapore"
                  - option "United Arab Emirates"
          - generic [ref=e376]:
            - generic [ref=e377]: Step 1 of 5
            - button "Next Step" [active] [ref=e379] [cursor=pointer]
```

# Test source

```ts
  1   | import { createBdd } from "playwright-bdd";
  2   | import { expect } from "allure-playwright";
  3   | //import { Tenantmanagementpage } from "../pages/Tenantpage.js";
  4   | import { Homepage as Tenantmanagementpage } from "../pages/Tenantpage.js";
  5   | const { Given, When, Then, Before } = createBdd();
  6   | 
  7   | /** @type {Tenantmanagementpage} */
  8   | let tenantmanagementpage;
  9   | 
  10  | Before(async ({ page }) => {
  11  |  tenantmanagementpage = new Tenantmanagementpage(page);
  12  | });
  13  | 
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
  35  |   const cardCount = Number(await tenantmanagementpage.cardCountText.innerText());
  36  |   await expect(tenantmanagementpage.tenantRows).toHaveCount(cardCount);
  37  | });
  38  | 
  39  | 
  40  | 
  41  | Then('user validates the searched tenant details in the table {string}', async ({}, searchtenant) => {
  42  |   await tenantmanagementpage.enterSearchtenant(searchtenant)
  43  |   await expect(tenantmanagementpage.searchtenant).toHaveValue(searchtenant)
  44  |   const searchvalue = await tenantmanagementpage.getSearchtenant()
  45  |   console.log('Searched tenant value is:' +searchvalue)
  46  |   const tablecolumns = await tenantmanagementpage.tenantlist.allTextContents()
  47  |   console.log('Tenant management table columns are:' +tablecolumns)
  48  | });
  49  | 
  50  | 
  51  | When('user selects dropdown to filter the  {string}', async ({}, tenantstatus) => {
  52  |   await tenantmanagementpage.selectAllstatus(tenantstatus)
  53  |   const allstatusvalue = await tenantmanagementpage.getAllstatus()
  54  |   console.log('Selected All status value is:' +allstatusvalue)
  55  |   const tablecolumns = await tenantmanagementpage.tenantlist.allTextContents()
  56  |   console.log('Tenant management table columns are:' +tablecolumns)
  57  | });
  58  | 
  59  | 
  60  | 
  61  | When('user validates the dropdown  {string}', async ({}, Alldbstrategies) => {
  62  |   await tenantmanagementpage.selectDbstatus(Alldbstrategies)
  63  |   const dbstatusvalue = await tenantmanagementpage.getDbstatus()
  64  |   console.log('Selected DB status value is:' +dbstatusvalue)
  65  |   const tablecolumns = await tenantmanagementpage.tenantlist.allTextContents()
  66  |   console.log('Tenant management table columns are:' +tablecolumns)
  67  | });
  68  | 
  69  | When('user clicks on Create new tenant button', async ({}) => {
  70  |  await tenantmanagementpage.clickNewtenant()
  71  |  const heading= await tenantmanagementpage.newtenant.textContent()
  72  |  console.log('Tenant management page heading is:' + heading)
  73  | });
  74  | 
  75  | Then('user enters the tenant details {string}', async ({}, tenantname) => {
  76  |   await tenantmanagementpage.enterTenantname(tenantname)
  77  | });
  78  | 
  79  | When('user enters the tenant code {string}', async ({}, tenantcode) => {
  80  |   await tenantmanagementpage.enterTenantcode(tenantcode)
  81  | });
  82  | 
  83  | Then('user enters the tenant domain {string}', async ({}, tenantdomain) => {
  84  |   await tenantmanagementpage.enterTenantdomain(tenantdomain)
  85  | });
  86  | 
  87  | When('user selects the industrytype {string}', async ({}, industrytype) => {
  88  |   await tenantmanagementpage.selectIndustrytype(industrytype)
  89  | });
  90  | 
  91  | Then('user selects the countrytype {string}', async ({}, countrytype) => {
  92  |   await tenantmanagementpage.selectCountrytype(countrytype)
  93  | });
  94  | 
  95  | 
  96  |  
  97  | Then('user selects the next step button and validates the tenant creation success message {string}', async ({}, arg) => {
  98  |   await tenantmanagementpage.clickNextstepbutton()
  99  |   if (arg.trim().toLowerCase() === 'failure') {
> 100 |     await expect(tenantmanagementpage.errormessage).toBeVisible()
      |                                                     ^ Error: toBeVisible can be only used with Locator object, was called with undefined
  101 |     const errormessage = await tenantmanagementpage.errormessage.textContent()
  102 |     console.log('Error message displayed:' + errormessage)
  103 |   } 
  104 |   else if (arg.trim().toLowerCase() === 'success') {
  105 |     await expect(tenantmanagementpage.tickgreencolourchange).toBeVisible()
  106 |     const successmessage = await tenantmanagementpage.tickgreencolourchange.textContent()
  107 |     console.log('Success message displayed:' + successmessage)
  108 |   }
  109 | });
  110 | 
  111 | 
```