# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Tenantmanagement.feature.spec.js >> HRMS super Admin panel Tenant management >> verify Tenant management table content >> Example #1
- Location: .features-gen\features\Tenantmanagement.feature.spec.js:19:9

# Error details

```
TypeError: Tenantmanagementpage is not a constructor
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
  9  | Before(async ({ page }) => {
  10 |     Tenantmanagementpage = new Tenantmanagementpage(page);
  11 | });
  12 | 
  13 | Given('user navigates to Tenant management page', async ({}) => {
  14 |     await Tenantmanagementpage.clickTenantmanagement();
  15 |     await expect(Tenantmanagementpage.tenantmanagementheadinbg).toBeVisible();
  16 |     const heading= await Tenantmanagementpage.tenantmanagementheadinbg.textContent()
> 17 |     console.log('Tenant management page heading is:' + heading)
     |                          ^ TypeError: Tenantmanagementpage is not a constructor
  18 | });
  19 |   
  20 | Then('user validates the Tenant management page content', async ({}) => {
  21 |   await expect(Tenantmanagementpage.tenantsummaycards).toBeVisible();
  22 |   const summarycards = await Tenantmanagementpage.tenantsummaycards.textContent
  23 |   console.log('summaycards of tenant management:' +summarycards)
  24 | });
  25 | 
  26 | When('user should see Tenant management table with all columns', async ({}) => {  // Step: When user should see Tenant management table with all columns
  27 |  await expect(Tenantmanagementpage.tenantlist).toBeVisible();   
  28 |  const tablecolumns = await Tenantmanagementpage.tenantlist.textContent()
  29 |  console.log('Tenant management table columns are:' +tablecolumns)
  30 | });
  31 | 
  32 | Then('user validates summary cards count with table count', async ({}) => {
  33 |  
  34 |   const cardcount = await Tenantmanagementpage.cardcount.stringValue()
  35 |   console.log('summaycards of tenant management:' +cardcount)
  36 |  
  37 |   const tablecolumns = await Tenantmanagementpage.tenantlist.toHaveCount(parseInt(cardcount))
  38 |   console.log('Tenant management table columns are:' +tablecolumns)
  39 | 
  40 |   await expect(parseInt(cardcount)).toEqual(tablecolumns)
  41 |   console.log('Tenant management summary cards count and table count are matching:' +cardcount + '==' +tablecolumns)
  42 | });
  43 | 
  44 | 
  45 | 
  46 | Then('user validates the searched tenant details in the table {string}', async ({}, searchtenant) => {
  47 |   await Tenantmanagementpage.enterSearchtenant(searchtenant)
  48 |   await expect(Tenantmanagementpage.searchtenant).toHaveValue(searchtenant)
  49 |   const searchvalue = await Tenantmanagementpage.getSearchtenant()
  50 |   console.log('Searched tenant value is:' +searchvalue)
  51 |   const tablecolumns = await Tenantmanagementpage.tenantlist.allTextContents()
  52 |   console.log('Tenant management table columns are:' +tablecolumns)
  53 | });
  54 | 
  55 | 
  56 | When('user selects dropdown to filter the  {string}', async ({}, tenantstatus) => {
  57 |   await Tenantmanagementpage.selectAllstatus(tenantstatus)
  58 |   const allstatusvalue = await Tenantmanagementpage.getAllstatus()
  59 |   console.log('Selected All status value is:' +allstatusvalue)
  60 |   const tablecolumns = await Tenantmanagementpage.tenantlist.allTextContents()
  61 |   console.log('Tenant management table columns are:' +tablecolumns)
  62 | });
  63 | 
  64 | 
  65 | 
  66 | When('user validates the dropdown  {string}', async ({}, Alldbstrategies) => {
  67 |   await Tenantmanagementpage.selectDbstatus(Alldbstrategies)
  68 |   const dbstatusvalue = await Tenantmanagementpage.getDbstatus()
  69 |   console.log('Selected DB status value is:' +dbstatusvalue)
  70 |   const tablecolumns = await Tenantmanagementpage   .tenantlist.allTextContents()
  71 |   console.log('Tenant management table columns are:' +tablecolumns)
  72 | });
  73 | 
  74 | 
```