# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Tenantmanagement.feature.spec.js >> HRMS super Admin panel Tenant management >> Verify Tenant management page content
- Location: .features-gen\features\Tenantmanagement.feature.spec.js:10:7

# Error details

```
Error: locator.textContent: Error: strict mode violation: locator('//h3[@class=\'text-2xl font-bold text-gray-900 mt-1\']') resolved to 4 elements:
    1) <h3 class="text-2xl font-bold text-gray-900 mt-1">3</h3> aka getByRole('heading', { name: '3' })
    2) <h3 class="text-2xl font-bold text-gray-900 mt-1">2</h3> aka getByRole('heading', { name: '2' })
    3) <h3 class="text-2xl font-bold text-gray-900 mt-1">0</h3> aka getByRole('heading', { name: '0', exact: true })
    4) <h3 class="text-2xl font-bold text-gray-900 mt-1">150</h3> aka getByRole('heading', { name: '150' })

Call log:
  - waiting for locator('//h3[@class=\'text-2xl font-bold text-gray-900 mt-1\']')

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
          - link "Tenant Management" [active] [ref=e70] [cursor=pointer]:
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
```

# Test source

```ts
  1  | import { createBdd } from "playwright-bdd";
  2  | import { expect } from "allure-playwright";
  3  | //import { Tenantmanagementpage } from "../pages/Tenantpage.js";
  4  | import { Homepage as Tenantmanagementpage } from "../pages/Tenantpage.js";
  5  | const { Given, When, Then, Before } = createBdd();
  6  | 
  7  | /** @type {Tenantmanagementpage} */
  8  | let tenantmanagementpage;
  9  | 
  10 | Before(async ({ page }) => {
  11 |  tenantmanagementpage = new Tenantmanagementpage(page);
  12 | });
  13 | 
  14 | Given('user navigates to Tenant management page', async ({}) => {
  15 |     await tenantmanagementpage.clickTenantmanagement();
  16 |     await expect(tenantmanagementpage.tenantmanagementheadinbg).toBeVisible();
  17 |     const heading= await tenantmanagementpage.tenantmanagementheadinbg.textContent()
  18 |     console.log('Tenant management page heading is:' + heading)
  19 | });
  20 |   
  21 | Then('user validates the Tenant management page content', async ({}) => {
  22 |   await expect(tenantmanagementpage.tenantsummaycards).toBeVisible();
  23 |   const summarycards = await tenantmanagementpage.tenantsummaycards.textContent
  24 |   console.log('summaycards of tenant management:' +summarycards)
  25 | });
  26 | 
  27 | When('user should see Tenant management table with all columns', async ({}) => {  // Step: When user should see Tenant management table with all columns
  28 |  await expect(tenantmanagementpage.tenantlist).toBeVisible();   
  29 |  const tablecolumns = await tenantmanagementpage.tenantlist.textContent()
  30 |  console.log('Tenant management table columns are:' +tablecolumns)
  31 | });
  32 | 
  33 | Then('user validates summary cards count with table count', async ({}) => {
  34 |  
  35 |   const cardcount = await tenantmanagementpage.cardcount.textContent()
  36 |   console.log('summaycards of tenant management:' +cardcount)
  37 |  
  38 |   const tablecolumns = await tenantmanagementpage.tenantlist.toHaveCount(parseInt(cardcount))
  39 |   console.log('Tenant management table columns are:' +tablecolumns)
> 40 | 
     |                                                          ^ Error: locator.textContent: Error: strict mode violation: locator('//h3[@class=\'text-2xl font-bold text-gray-900 mt-1\']') resolved to 4 elements:
  41 |   await expect(parseInt(cardcount)).toEqual(tablecolumns)
  42 |   console.log('Tenant management summary cards count and table count are matching:' +cardcount + '==' +tablecolumns)
  43 | });
  44 | 
  45 | 
  46 | 
  47 | Then('user validates the searched tenant details in the table {string}', async ({}, searchtenant) => {
  48 |   await tenantmanagementpage.enterSearchtenant(searchtenant)
  49 |   await expect(tenantmanagementpage.searchtenant).toHaveValue(searchtenant)
  50 |   const searchvalue = await tenantmanagementpage.getSearchtenant()
  51 |   console.log('Searched tenant value is:' +searchvalue)
  52 |   const tablecolumns = await tenantmanagementpage.tenantlist.allTextContents()
  53 |   console.log('Tenant management table columns are:' +tablecolumns)
  54 | });
  55 | 
  56 | 
  57 | When('user selects dropdown to filter the  {string}', async ({}, tenantstatus) => {
  58 |   await tenantmanagementpage.selectAllstatus(tenantstatus)
  59 |   const allstatusvalue = await tenantmanagementpage.getAllstatus()
  60 |   console.log('Selected All status value is:' +allstatusvalue)
  61 |   const tablecolumns = await tenantmanagementpage.tenantlist.allTextContents()
  62 |   console.log('Tenant management table columns are:' +tablecolumns)
  63 | });
  64 | 
  65 | 
  66 | 
  67 | When('user validates the dropdown  {string}', async ({}, Alldbstrategies) => {
  68 |   await tenantmanagementpage.selectDbstatus(Alldbstrategies)
  69 |   const dbstatusvalue = await tenantmanagementpage.getDbstatus()
  70 |   console.log('Selected DB status value is:' +dbstatusvalue)
  71 |   const tablecolumns = await tenantmanagementpage.tenantlist.allTextContents()
  72 |   console.log('Tenant management table columns are:' +tablecolumns)
  73 | });
  74 | 
  75 | 
```