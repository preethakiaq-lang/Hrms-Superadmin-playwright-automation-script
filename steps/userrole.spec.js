import { createBdd } from "playwright-bdd";
import { expect } from "allure-playwright";
import { userrolepage } from "../pages/userrolepage.js";
const { Given, When, Then, Before } = createBdd();

/** @type {userrolepage} */
let Userrolepage;

Before(async ({ page }) => {
 Userrolepage = new userrolepage(page);
});
 
Given('user navigates to user and roles management page', async ({}) => {
  await Userrolepage.clickuserrolebutton();
});

When('user selects the user directories from navigation menu', async ({}) => {
  await Userrolepage.clickuserdirectorybutton();
});

Then('user validates the user and roles management page content', async ({}) => {
  await expect(Userrolepage.page).toHaveURL(/user-directory/)
    await expect(Userrolepage.userroleheader).toBeVisible();
   const userheader = await Userrolepage.userroleheader.textContent();
   console.log("UserRole header:", userheader);
});

When('user validates the summary cards details in user management page menu', async ({}) => {
  await expect(Userrolepage.summarycards).toBeVisible();
  const summarycards = await Userrolepage.summarycards.textContent();
  console.log("Summary Cards:", summarycards);
});

When('user selects the add to platformuser button', async ({}) => {
    await  Userrolepage.clickadduserbutton();
});

When('user enters the emailAddress in the emailfield {string}', async ({}, EmailAddress) => {
  await Userrolepage.enteremailaddress(EmailAddress);
});

When('user enters the initialpassword in the field  {string}', async ({}, initialpassword) => {
  await Userrolepage.enterinitialpassword(initialpassword);
});

When('user  enters the phonenumber in the field  {string}', async ({}, phonenumber) => {  // Step: When user  enters the phonenumber in the field  ""
  await Userrolepage.enterphonenumber(phonenumber);
});

When('selects the roles from the dropdown and selects the role {string}', async ({}, roles) => {
  
  await Userrolepage.selectassignedrole(roles);
});

Then('user validates with platform  created  with status  {string}', async ({}, status) => {
 
 await Userrolepage.verifycreateuserbutton();

 if(status=="failure"){
  const validationmessage = await Userrolepage.Emailaddressfield.evaluate((el) => el.validationMessage);
  console.log("Validation Message:", validationmessage);
  expect(validationmessage).toBe("Please fill out this field.");
 }
 else{
    await expect(Userrolepage.successmessage).toBeVisible();
    const successmessage = await Userrolepage.successmessage.textContent();
    console.log("Success Message:", successmessage);

 }});
 When('user selects the rolemanagement tab menu', async ({}) => {
    await Userrolepage.clickrolemanagementbutton();
    await expect(Userrolepage.rolemanagementpagecontent).toBeVisible();
    const rolemanagementpagecontent = await Userrolepage.rolemanagementpagecontent.textContent();
    console.log("Role Management Page Content:", rolemanagementpagecontent);
  }
);

When('user clicks create new role button', async ({}) => {
  await Userrolepage.clickcreateuserrolebutton();
   await expect(Userrolepage.page).toHaveURL(/role/)
  await expect(Userrolepage.createroleheheader).toBeVisible();
  const createroleheheader = await Userrolepage.createroleheheader.textContent();
  console.log("Create Role Header:", createroleheheader);
});

Then('user enters the rolename {string}', async ({}, rolename) => {
    await Userrolepage.enterrolename(rolename);
});

When('user enters the description {string}', async ({}, roledescription) => {
   await Userrolepage.enterroledescription(roledescription);
});

When('user clicks the permissionmanagement tab menu', async ({}) => {
  await Userrolepage.clickpermissionmanagementbutton();
});

Then('user validates the permissionmanagement page content', async ({}) => {
  await expect(Userrolepage.permissionpagecontent).toBeVisible();
  const permissionpagecontent = await Userrolepage.permissionpagecontent.textContent();
  console.log("Permission Management Page Content:", permissionpagecontent);
});
Then('user validates with platform  created    {string}', async ({}, status) => {
  if(status=="failure"){
    const validationmessage = await Userrolepage.rolenamefield.evaluate((el) => el.validationMessage);
  console.log("Validation Message:", validationmessage);
  expect(validationmessage).toBe("Please fill out this field.");
 }
 else{
    await expect(Userrolepage.successmessage).toBeVisible();
    const successmessage = await Userrolepage.successmessage.textContent();
    console.log("Success Message:", successmessage);

 }
});

When('user selects the attachment checkbox', async ({}) => {
  await Userrolepage.verifycheckbox()
});


//


