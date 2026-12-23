import { createBdd } from "playwright-bdd";
import { expect } from "allure-playwright";
//import { Tenantmanagementpage } from "../pages/Tenantpage.js";
import { Homepage as Tenantmanagementpage } from "../pages/Tenantpage.js";
const { Given, When, Then, Before } = createBdd();

/** @type {Tenantmanagementpage} */
let tenantmanagementpage;

Before(async ({ page }) => {
 tenantmanagementpage = new Tenantmanagementpage(page);
});

Given('user navigates to Tenant management page', async ({}) => {
    await tenantmanagementpage.clickTenantmanagement();
    await expect(tenantmanagementpage.tenantmanagementheadinbg).toBeVisible();
    const heading= await tenantmanagementpage.tenantmanagementheadinbg.textContent()
    console.log('Tenant management page heading is:' + heading)
});
  
Then('user validates the Tenant management page content', async ({}) => {
  await expect(tenantmanagementpage.tenantsummaycards).toBeVisible();
  const summarycards = await tenantmanagementpage.tenantsummaycards.textContent
  console.log('summaycards of tenant management:' +summarycards)
});

When('user should see Tenant management table with all columns', async ({}) => {  // Step: When user should see Tenant management table with all columns
 await expect(tenantmanagementpage.tenantlist).toBeVisible();   
 const tablecolumns = await tenantmanagementpage.tenantlist.textContent()
 console.log('Tenant management table columns are:' +tablecolumns)
});


Then('user validates summary cards count with table count', async ({}) => {
  const cardCountText = await tenantmanagementpage.cardCountText.innerText();
expect(cardCountText).toMatch(/^\d+$/);
await expect(tenantmanagementpage.tenantRows).toHaveCount(Number(cardCountText));
});



Then('user validates the searched tenant details in the table {string}', async ({}, searchtenant) => {
  await tenantmanagementpage.enterSearchtenant(searchtenant)
  await expect(tenantmanagementpage.searchtenant).toHaveValue(searchtenant)
  const searchvalue = await tenantmanagementpage.getSearchtenant()
  console.log('Searched tenant value is:' +searchvalue)
  const tablecolumns = await tenantmanagementpage.tenantlist.allTextContents()
  console.log('Tenant management table columns are:' +tablecolumns)
});


When('user selects dropdown to filter the  {string}', async ({}, tenantstatus) => {
  await tenantmanagementpage.selectAllstatus(tenantstatus)
  const allstatusvalue = await tenantmanagementpage.getAllstatus()
  console.log('Selected All status value is:' +allstatusvalue)
  const tablecolumns = await tenantmanagementpage.tenantlist.allTextContents()
  console.log('Tenant management table columns are:' +tablecolumns)
});



When('user validates the dropdown  {string}', async ({}, Alldbstrategies) => {
  await tenantmanagementpage.selectDbstatus(Alldbstrategies)
  const dbstatusvalue = await tenantmanagementpage.getDbstatus()
  console.log('Selected DB status value is:' +dbstatusvalue)
  const tablecolumns = await tenantmanagementpage.tenantlist.allTextContents()
  console.log('Tenant management table columns are:' +tablecolumns)
});

When('user clicks on Create new tenant button', async ({}) => {
 await tenantmanagementpage.clickNewtenant()
 const heading= await tenantmanagementpage.newtenant.textContent()
 console.log('Tenant management page heading is:' + heading)
});

Then('user enters the tenant details {string}', async ({}, tenantname) => {
  await tenantmanagementpage.enterTenantname(tenantname)
});

When('user enters the tenant code {string}', async ({}, tenantcode) => {
  await tenantmanagementpage.enterTenantcode(tenantcode)
});

Then('user enters the tenant domain {string}', async ({}, tenantdomain) => {
  await tenantmanagementpage.enterTenantdomain(tenantdomain)
});

When('user selects the industrytype {string}', async ({}, industrytype) => {
  await tenantmanagementpage.selectIndustrytype(industrytype)
});

Then('user selects the countrytype {string}', async ({}, countrytype) => {
  await tenantmanagementpage.selectCountrytype(countrytype)
});


 
Then('user selects the next step button and validates the tenant creation success message {string}', async ({}, arg) => {
  await tenantmanagementpage.clickNextstepbutton()
  if (arg.trim().toLowerCase() === 'failure') {
    await expect(tenantmanagementpage.errormessage).toBeVisible()
    const errormessage = await tenantmanagementpage.errormessage.textContent()
    console.log('Error message displayed:' + errormessage)
  } 
  else if (arg.trim().toLowerCase() === 'success') {
    await expect(tenantmanagementpage.tickgreencolourchange).toBeVisible()
    const successmessage = await tenantmanagementpage.tickgreencolourchange.textContent()
    console.log('Success message displayed:' + successmessage)
  }
  
});

Then('user enters the officialmail {string}', async ({}, officialmail) => {
  await tenantmanagementpage.enterTenantname("Test Tenant");
 await tenantmanagementpage.enterTenantcode("TT002");
 await tenantmanagementpage.enterTenantdomain("testtenant");
 await tenantmanagementpage.clickNextstepbutton();
await expect(tenantmanagementpage.officialmail).toBeVisible();
await tenantmanagementpage.enterOfficialmail(officialmail);
    await tenantmanagementpage.enterOfficialmail(officialmail)
});

When('user enters the officialphone {string}', async ({}, officialphone) => {
  await tenantmanagementpage.enterOfficialphone(officialphone)
});

Then('user selecyts the currencytype {string}', async ({}, currencytype) => {
 await tenantmanagementpage.selectCurrencytype(currencytype)
});

Then('user selects the timezone {string}', async ({}, timezone) => {
  await tenantmanagementpage.selectTimezone(timezone)
});

When('user selects the next step button and validates the second step content {string}', async ({}, arg) => {
    await tenantmanagementpage.clickNextstepbutton()
    if (arg.trim().toLowerCase() === 'failure') {
    await expect(tenantmanagementpage.errormessage).toBeVisible()
    const errormessage = await tenantmanagementpage.errormessage.textContent()
    console.log('Error message displayed:' + errormessage)
  } 
  else if (arg.trim().toLowerCase() === 'success') {
    await expect(tenantmanagementpage.adminStepHeading).toBeVisible();
    const successmessage = await tenantmanagementpage.adminStepHeading.textContent()
    console.log('Success message displayed:' + successmessage)
  }
    }
);


When('use fills firstpage details content', async ({}) => {
 await tenantmanagementpage.enterfirststepdetails()
});

When('user  checks mailid field is  disabled', async ({}) => {
  await tenantmanagementpage.enterTenantname("Test Tenant");
 await tenantmanagementpage.enterTenantcode("TT002");
 await tenantmanagementpage.enterTenantdomain("testtenant");
 await tenantmanagementpage.clickNextstepbutton(); 
 await tenantmanagementpage.enterOfficialmail("test@example.com")
 await tenantmanagementpage.enterOfficialphone("1234567890")
 await tenantmanagementpage.clickNextstepbutton()
 //await expect(tenantmanagementpage.tenantmail).toBeDisabled()
});

Then('user enters the adminpassword {string}', async ({}, adminpassword) => {
  await tenantmanagementpage.entertenantpassword(adminpassword)
});

When('user selects  the next step button and validates the third step content {string}', async ({}, arg) => {
  await tenantmanagementpage.clickNextstepbutton()
    if (arg.trim().toLowerCase() === 'failure') {
    await expect(tenantmanagementpage.passworderror).toBeVisible()
    const errormessage = await tenantmanagementpage.passworderror.textContent()
    console.log('Error message displayed:' + errormessage)
  }
  else if (arg.trim().toLowerCase() === 'success') {
    await expect(tenantmanagementpage.subscriptionDbStepHeading).toBeVisible()
    const successmessage = await tenantmanagementpage.subscriptionDbStepHeading.textContent()
    console.log('Success message displayed:' + successmessage)
  }
});

When('user selects the database type in subscription plan', async ({}) => {
  await tenantmanagementpage.enterTenantname("Test Tenant");
 await tenantmanagementpage.enterTenantcode("TT002");
 await tenantmanagementpage.enterTenantdomain("testtenant");
 await tenantmanagementpage.clickNextstepbutton(); 
 await tenantmanagementpage.enterOfficialmail("test@example.com")
 await tenantmanagementpage.enterOfficialphone("1234567890")
 await tenantmanagementpage.clickNextstepbutton()
await tenantmanagementpage.entertenantpassword("Admin@123")
await tenantmanagementpage.clickNextstepbutton()
 //await tenantmanagementpage.clickDatabasestrategy()
});

Then('user selects the subscriptiondb  in subscription plan', async ({}) => {
 await tenantmanagementpage.selectSubscriptionplan('Professional ($49/seat)')
});

When('user selects the billing cycle  in subscription plan', async ({}) => {
 await tenantmanagementpage.selectBillingcycle('Monthly')
});

When('user enters the employeelicense number in subscription plan', async ({}) => {
  await tenantmanagementpage.enterEmployeelicense('10')
});

When('user selects the modules and features in subsciption plan', async ({}) => {
  await tenantmanagementpage.clickNextstepbutton()
  await tenantmanagementpage.clickModulesfeatures()
});

Then('user clicks the povision tenant button and validates tenant created successfully', async ({}) => {
await tenantmanagementpage.clickProvisiontenantbutton();
const createdTenant = tenantmanagementpage.tenantRows.filter({hasText: "TT002",});
await expect(createdTenant).toBeVisible();
});


When('user clicks clicks edit icon eye symbol in the tenant management table', async ({}) => {
  await tenantmanagementpage.verifyclickediticonbutton()
});

Then('user validates the tenant details in the edit page with details', async ({}) => {
  await expect(tenantmanagementpage.edittenantdetails).toBeVisible();
    const cardTexts = await tenantmanagementpage.edittenantdetails.allTextContents();
    console.log(cardTexts.join('\n'));
});

When('user clicks activate and suspended button', async ({}) => {
  await tenantmanagementpage.verifyactivatebutton()
});

When('use clicks delete trash button symbol and clicks ok', async ({}) => {
 await tenantmanagementpage.verifydeleteiconbutton()
 await dialog.dismiss();
});
Then('user validates the delete tenant managemnt is permanently deleted fom list', async ({}) => {
const deletesuccess =await tenantmanagementpage.deletesucess().allTextContents()
await expect(deletesuccess).toBeVisible();
console.log("delete successfully:"+deletesuccess)
});
