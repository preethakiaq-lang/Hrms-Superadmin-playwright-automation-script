# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Tenantmanagement.feature.spec.js >> HRMS super Admin panel Tenant management >> verify Tenant management table content >> Example #1
- Location: .features-gen\features\Tenantmanagement.feature.spec.js:19:9

# Error details

```
SyntaxError: C:\QA-Web-Automation-Playwright-Hybrid-Framework-HRMSuperAdmin\pages\Tenantpage.js: Unexpected token (44:5)

  42 |     async selectDbstatus(status){
  43 |         await this.dbstatus.selectOption({label: status})
> 44 |     }
     |      ^
```

# Test source

```ts
  1  | import { createBdd } from "playwright-bdd";
  2  | import { expect } from "allure-playwright";
  3  | //import { Tenantmanagementpage } from "../pages/Tenantpage.js";
  4  | import { Homepage as Tenantmanagementpage } from "../pages/Tenantpage.js";
> 5  | const { Given, When, Then, Before } = createBdd();
     |                   ^ SyntaxError: C:\QA-Web-Automation-Playwright-Hybrid-Framework-HRMSuperAdmin\pages\Tenantpage.js: Unexpected token (44:5)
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
  35 |   const cardcount = await tenantmanagementpage.cardcount.stringValue()
  36 |   console.log('summaycards of tenant management:' +cardcount)
  37 |  
  38 |   const tablecolumns = await tenantmanagementpage.tenantlist.toHaveCount(parseInt(cardcount))
  39 |   console.log('Tenant management table columns are:' +tablecolumns)
  40 | 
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