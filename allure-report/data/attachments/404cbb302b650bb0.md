# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Tenantmanagement.feature.spec.js >> HRMS super Admin panel Tenant management >> Verify Tenant management page content
- Location: .features-gen\features\Tenantmanagement.feature.spec.js:11:7

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  getByRole('rowgroup').nth(1).getByRole('row')
Expected: NaN
Received: 3
Timeout:  5000ms

Call log:
  - Expect "toHaveCount" getByRole('rowgroup').nth(1).getByRole('row') with timeout 5000ms
  - waiting for getByRole('rowgroup').nth(1).getByRole('row')
    13 × locator resolved to 3 elements
       - unexpected value "3"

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
          - link "Tenant Management" [active] [ref=e59] [cursor=pointer]:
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
> 36  |   await expect(tenantmanagementpage.tenantRows).toHaveCount(cardCount);
      |                                                 ^ Error: expect(locator).toHaveCount(expected) failed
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
  100 |     await expect(tenantmanagementpage.errormessage).toBeVisible()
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