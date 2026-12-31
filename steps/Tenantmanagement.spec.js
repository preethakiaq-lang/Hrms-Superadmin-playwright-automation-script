import { createBdd } from "playwright-bdd";
import { expect } from "allure-playwright";
//import { Tenantmanagementpage } from "../pages/Tenantpage.js";
import { Homepage as Tenantmanagementpage } from "../pages/Tenantpage.js";
const { Given, When, Then, Before } = createBdd();

/** @type {Tenantmanagementpage} */
let tenantmanagementpage;
let tenantWizardDetails;

Before(async ({ page }) => {
 tenantmanagementpage = new Tenantmanagementpage(page);
 tenantWizardDetails = undefined;
});

Given('user navigates to Tenant management page', async ({}) => {
    await tenantmanagementpage.clickTenantmanagement();
    await expect(tenantmanagementpage.page).toHaveURL(/tenant/)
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
<<<<<<< HEAD
await dialog.dismiss();
=======
 await dialog.dismiss();
>>>>>>> 1547b4c (Added playwright automation scripts)
});
Then('user validates the delete tenant managemnt is permanently deleted fom list', async ({}) => {
const deletesuccess =await tenantmanagementpage.deletesucess().allTextContents()
await expect(deletesuccess).toBeVisible();
console.log("delete successfully:"+deletesuccess)
<<<<<<< HEAD
=======
});

When('user fills the tenant wizard up to step {string} with the details', async ({}, laststep, dataTable) => {
  const lastStep = Number(laststep);
  const details = dataTable.rowsHash();

  if (!Number.isInteger(lastStep) || lastStep < 1 || lastStep > 5) {
    throw new Error(`Unsupported tenant wizard step: ${laststep}`);
  }

  if (lastStep === 5 && details.tenantname && details.tenantcode && details.officialmail) {
    const uniqueSuffix = Date.now().toString(36).toUpperCase();
    details.tenantname = `${details.tenantname} ${uniqueSuffix}`;
    details.tenantcode = `TT${uniqueSuffix}`;
    details.domainname = `testtenant-${uniqueSuffix}.com`;
    details.officialmail = `officialmail-${uniqueSuffix}@example.com`;
  }

  tenantWizardDetails = details;

  const hasValue = (value) => value !== undefined && value.trim() !== '';
  const isPlaceholder = (value) => value.startsWith('REPLACE_');

  await tenantmanagementpage.enterTenantname(details.tenantname ?? '');
  await tenantmanagementpage.enterTenantcode(details.tenantcode ?? '');
  await tenantmanagementpage.enterTenantdomain(details.domainname ?? '');
  if (hasValue(details.industrytype)) {
    await tenantmanagementpage.selectIndustrytype(details.industrytype);
  }
  if (hasValue(details.countrytype)) {
    await tenantmanagementpage.selectCountrytype(details.countrytype);
  }
  await tenantmanagementpage.clickNextstepbutton();
  if (lastStep === 1) return;

  await tenantmanagementpage.enterOfficialmail(details.officialmail ?? '');
  if (hasValue(details.officialphone)) {
    await tenantmanagementpage.enterOfficialphone(details.officialphone);
  }
  if (hasValue(details.currencytype)) {
    await tenantmanagementpage.selectCurrencytype(details.currencytype);
  }
  if (hasValue(details.timezone)) {
    await tenantmanagementpage.selectTimezone(details.timezone);
  }
  await tenantmanagementpage.clickNextstepbutton();
  if (lastStep === 2) return;

  await tenantmanagementpage.entertenantpassword(details.adminpassword ?? '');
  await tenantmanagementpage.clickNextstepbutton();
  if (lastStep === 3) return;

  if (hasValue(details.databasetype) && !isPlaceholder(details.databasetype)) {
    await tenantmanagementpage.page.getByText(details.databasetype, { exact: true }).click();
  }
  if (hasValue(details.subscription) && !isPlaceholder(details.subscription)) {
    await tenantmanagementpage.selectSubscriptionplan(details.subscription);
  }
  if (hasValue(details.billingcycle) && !isPlaceholder(details.billingcycle)) {
    await tenantmanagementpage.selectBillingcycle(details.billingcycle);
  }
  if (hasValue(details.licences)) {
    await tenantmanagementpage.enterEmployeelicense(details.licences);
  }

  if (lastStep === 5) {
    await tenantmanagementpage.clickNextstepbutton();
  }
  if (hasValue(details.module) && !isPlaceholder(details.module)) {
    await tenantmanagementpage.page.getByRole('button', { name: details.module, exact: true }).click();
  }

  if (lastStep === 5) {
    await tenantmanagementpage.clickProvisiontenantbutton();
  }
});

Then('user validates step {string} result is {string}', async ({}, laststep, result) => {
  const step = Number(laststep);

  if (result.trim().toLowerCase() === 'failure') {
    if (step === 3) {
      await expect(tenantmanagementpage.passworderror).toBeVisible();
    } else if (step === 2) {
      const emailIsInvalid = await tenantmanagementpage.officialmail.evaluate((input) => !input.checkValidity());
      expect(emailIsInvalid).toBe(true);
    } else {
      await expect(tenantmanagementpage.errormessage).toBeVisible();
    }
    return;
  }

  if (result.trim().toLowerCase() !== 'success') {
    throw new Error(`Unsupported tenant wizard result: ${result}`);
  }
  if (step !== 5 || !tenantWizardDetails?.tenantcode) {
    throw new Error(`Success validation requires a completed step 5 and tenant code (step: ${laststep})`);
  }

 
>>>>>>> 1547b4c (Added playwright automation scripts)
});
