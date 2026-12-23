# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Features.feature.spec.js >> HRMS super Admin panel >> HRMS super Admin login functionality >> Example #2
- Location: .features-gen\features\Features.feature.spec.js:16:9

# Error details

```
ReferenceError: LoginPage is not defined
```

# Test source

```ts
  1  | import { createBdd } from "playwright-bdd";
  2  | import { expect } from "allure-playwright";
  3  | 
  4  | const { Given, When, Then, Before } = createBdd();
  5  | 
  6  | /** @type {LoginPage} */
  7  | let loginPage;
  8  | 
  9  | /** @type {Tenantmanagementpage} */
  10 | let tenantmanagementpage;
  11 | 
  12 | Before(async ({ page }) => {
  13 |  loginPage = new LoginPage(page);
  14 |  tenantmanagementpage = new Tenantmanagementpage(page);
  15 | });
  16 | 
  17 | Given('user navigates to Tenant management page', async ({}) => {
  18 |     await tenantmanagementpage.clickTenantmanagement();
  19 |     await expect(tenantmanagementpage.tenantmanagementheadinbg).toBeVisible();
> 20 |     const heading= await tenantmanagementpage.tenantmanagementheadinbg.textContent()
     |   ^ ReferenceError: LoginPage is not defined
  21 |     console.log('Tenant management page heading is:' + heading)
  22 | });
  23 |   
  24 | Then('user validates the Tenant management page content', async ({}) => {
  25 |   await expect(tenantmanagementpage.tenantsummaycards).toBeVisible();
  26 |   const summarycards = await tenantmanagementpage.tenantsummaycards.textContent
  27 |   console.log('summaycards of tenant management:' +summarycards)
  28 | });
  29 | 
  30 | When('user should see Tenant management table with all columns', async ({}) => {  // Step: When user should see Tenant management table with all columns
  31 |  await expect(tenantmanagementpage.tenantlist).toBeVisible();   
  32 |  const tablecolumns = await tenantmanagementpage.tenantlist.textContent()
  33 |  console.log('Tenant management table columns are:' +tablecolumns)
  34 | });
  35 | 
  36 | Then('user validates summary cards count with table count', async ({}) => {
  37 |  
  38 |   const cardcount = await tenantmanagementpage.cardcount.stringValue()
  39 |   console.log('summaycards of tenant management:' +cardcount)
  40 |  
  41 |   const tablecolumns = await tenantmanagementpage.tenantlist.toHaveCount(parseInt(cardcount))
  42 |   console.log('Tenant management table columns are:' +tablecolumns)
  43 | 
  44 |   await expect(parseInt(cardcount)).toEqual(tablecolumns)
  45 |   console.log('Tenant management summary cards count and table count are matching:' +cardcount + '==' +tablecolumns)
  46 | });
  47 | 
  48 | 
  49 | 
  50 | Then('user validates the searched tenant details in the table {string}', async ({}, searchtenant) => {
  51 |   await tenantmanagementpage.enterSearchtenant(searchtenant)
  52 |   await expect(tenantmanagementpage.searchtenant).toHaveValue(searchtenant)
  53 |   const searchvalue = await tenantmanagementpage.getSearchtenant()
  54 |   console.log('Searched tenant value is:' +searchvalue)
  55 |   const tablecolumns = await tenantmanagementpage.tenantlist.allTextContents()
  56 |   console.log('Tenant management table columns are:' +tablecolumns)
  57 | });
  58 | 
  59 | 
  60 | When('user selects dropdown to filter the  {string}', async ({}, tenantstatus) => {
  61 |   await tenantmanagementpage.selectAllstatus(tenantstatus)
  62 |   const allstatusvalue = await tenantmanagementpage.getAllstatus()
  63 |   console.log('Selected All status value is:' +allstatusvalue)
  64 |   const tablecolumns = await tenantmanagementpage.tenantlist.allTextContents()
  65 |   console.log('Tenant management table columns are:' +tablecolumns)
  66 | });
  67 | 
  68 | 
  69 | 
  70 | When('user validates the dropdown  {string}', async ({}, Alldbstrategies) => {
  71 |   await tenantmanagementpage.selectDbstatus(Alldbstrategies)
  72 |   const dbstatusvalue = await tenantmanagementpage.getDbstatus()
  73 |   console.log('Selected DB status value is:' +dbstatusvalue)
  74 |   const tablecolumns = await tenantmanagementpage.tenantlist.allTextContents()
  75 |   console.log('Tenant management table columns are:' +tablecolumns)
  76 | });
  77 | 
  78 | 
```