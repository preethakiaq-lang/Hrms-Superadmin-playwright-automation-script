# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Tenantmanagement.feature.spec.js >> HRMS super Admin panel Tenant management >> Verify Tenant management page content
- Location: .features-gen\features\Tenantmanagement.feature.spec.js:10:7

# Error details

```
ReferenceError: tenantmanagementpage is not defined
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - region "Notifications Alt+T"
  - generic [ref=e3]:
    - generic [ref=e5]:
      - generic [ref=e6]: HRMS Platform Console
      - heading "Platform Super Admin" [level=1] [ref=e9]
      - paragraph [ref=e10]: Sign in to manage tenants, subscriptions, and platform infrastructure
      - generic [ref=e11]:
        - generic [ref=e12]:
          - generic [ref=e13]: Super Admin Email
          - textbox "admin@hrms.com" [ref=e14]: superadmin@hrms.com
        - generic [ref=e15]:
          - generic [ref=e16]: Password
          - generic [ref=e17]:
            - textbox "••••••••" [ref=e18]: SuperAdmin@123!
            - button [ref=e19]
        - generic [ref=e24] [cursor=pointer]:
          - checkbox "Remember session" [ref=e25]
          - generic [ref=e26]: Remember session
        - button "Authenticating..." [disabled] [ref=e27] [cursor=pointer]
    - generic [ref=e31]:
      - heading "Enterprise Multi-Tenant HRMS" [level=2] [ref=e32]
      - paragraph [ref=e33]: Centralized orchestration engine for tenant provisioning, multi-tenant databases, RBAC governance, and platform health.
```

# Test source

```ts
  1  | import { createBdd } from "playwright-bdd";
  2  | import { expect } from "allure-playwright";
  3  | 
  4  | const { Given, When, Then, Before } = createBdd();
  5  | 
  6  | /** @type {Tenantmanagementpage} */
  7  | let Tenantmanagementpage;
  8  | 
  9  | Given('user navigates to Tenant management page', async ({}) => {
> 10 |     await tenantmanagementpage.clickTenantmanagement();
     |     ^ ReferenceError: tenantmanagementpage is not defined
  11 |     await expect(tenantmanagementpage.tenantmanagementheadinbg).toBeVisible();
  12 |     const heading= await tenantmanagementpage.tenantmanagementheadinbg.textContent()
  13 |     console.log('Tenant management page heading is:' + heading)
  14 | });
  15 |   
  16 | Then('user validates the Tenant management page content', async ({}) => {
  17 |   await expect(tenantmanagementpage.tenantsummaycards).toBeVisible();
  18 |   const summarycards = await tenantmanagementpage.tenantsummaycards.textContent
  19 |   console.log('summaycards of tenant management:' +summarycards)
  20 | });
  21 | 
  22 | When('user should see Tenant management table with all columns', async ({}) => {  // Step: When user should see Tenant management table with all columns
  23 |  await expect(tenantmanagementpage.tenantlist).toBeVisible();   
  24 |  const tablecolumns = await tenantmanagementpage.tenantlist.textContent()
  25 |  console.log('Tenant management table columns are:' +tablecolumns)
  26 | });
  27 | 
  28 | Then('user validates summary cards count with table count', async ({}) => {
  29 |  
  30 |   const cardcount = await tenantmanagementpage.cardcount.stringValue()
  31 |   console.log('summaycards of tenant management:' +cardcount)
  32 |  
  33 |   const tablecolumns = await tenantmanagementpage.tenantlist.toHaveCount(parseInt(cardcount))
  34 |   console.log('Tenant management table columns are:' +tablecolumns)
  35 | 
  36 |   await expect(parseInt(cardcount)).toEqual(tablecolumns)
  37 |   console.log('Tenant management summary cards count and table count are matching:' +cardcount + '==' +tablecolumns)
  38 | });
  39 | 
  40 | 
  41 | 
  42 | Then('user validates the searched tenant details in the table {string}', async ({}, searchtenant) => {
  43 |   await tenantmanagementpage.enterSearchtenant(searchtenant)
  44 |   await expect(tenantmanagementpage.searchtenant).toHaveValue(searchtenant)
  45 |   const searchvalue = await tenantmanagementpage.getSearchtenant()
  46 |   console.log('Searched tenant value is:' +searchvalue)
  47 |   const tablecolumns = await tenantmanagementpage.tenantlist.allTextContents()
  48 |   console.log('Tenant management table columns are:' +tablecolumns)
  49 | });
  50 | 
  51 | 
  52 | When('user selects dropdown to filter the  {string}', async ({}, tenantstatus) => {
  53 |   await tenantmanagementpage.selectAllstatus(tenantstatus)
  54 |   const allstatusvalue = await tenantmanagementpage.getAllstatus()
  55 |   console.log('Selected All status value is:' +allstatusvalue)
  56 |   const tablecolumns = await tenantmanagementpage.tenantlist.allTextContents()
  57 |   console.log('Tenant management table columns are:' +tablecolumns)
  58 | });
  59 | 
  60 | 
  61 | 
  62 | When('user validates the dropdown  {string}', async ({}, Alldbstrategies) => {
  63 |   await tenantmanagementpage.selectDbstatus(Alldbstrategies)
  64 |   const dbstatusvalue = await tenantmanagementpage.getDbstatus()
  65 |   console.log('Selected DB status value is:' +dbstatusvalue)
  66 |   const tablecolumns = await tenantmanagementpage.tenantlist.allTextContents()
  67 |   console.log('Tenant management table columns are:' +tablecolumns)
  68 | });
  69 | 
  70 | 
```