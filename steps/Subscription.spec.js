import { createBdd } from "playwright-bdd";
import { expect } from "allure-playwright";
import { Subscriptionpage } from "../pages/Subscriptionpage.js";
const { Given, When, Then, Before } = createBdd();

/** @type {Subscriptionpage} */
let subscriptionpage;

Before(async ({ page }) => {
  subscriptionpage = new Subscriptionpage(page);
});


When('user navigates to subscription page', async ({}) => {
  await subscriptionpage.clicksubscriptionbutton();
  await expect(subscriptionpage.subscriptionheading).toBeVisible();
  const subscriptionpageheading = await subscriptionpage.subscriptionpagecontent.textContent();
  console.log("Subscription Page Content:", subscriptionpageheading);
});

Then('user validates the subscription page content', async ({}) => {
  await expect(subscriptionpage.subscriptionpagedetails).toBeVisible();
  const subscriptionpagecontent = await subscriptionpage.subscriptionpagedetails.textContent();
  console.log("Subscription Page Content:", subscriptionpagecontent);
});

When('user clicks the refresh button and validates the subscription page content', async ({}) => {
  await subscriptionpage.clickrefreshbutton();
  await expect(subscriptionpage.subscriptionpagedetails).toBeVisible();
  const subscriptionpagedetails = await subscriptionpage.subscriptionpagecontent.textContent();
  console.log("Subscription Page Content:", subscriptionpagedetails);
});

When('use clicks New subscription button and validates the subscription creation page content', async ({}) => {
  await subscriptionpage.clicknewsubscriptionbutton();
  await expect(subscriptionpage.newsubsciptionpageheader).toBeVisible();
  const subscriptioncreationpageheader = await subscriptionpage.newsubsciptionpageheader.textContent();
  console.log("Subscription Creation Page Content:", subscriptioncreationpageheader);
});

When('user enters the subscription plancode {string}', async ({}, plancode) => {
  await subscriptionpage.entersubscriptionplancode(plancode);
});

When('user enters the Displayname {string}', async ({}, Displayname) => {
  await subscriptionpage.entersubscriptiondisplayname(Displayname);
});

When('user enters the monthly price {string}', async ({}, monthlyprice) => {
  await subscriptionpage.entersubscriptionmonthlyprice(monthlyprice);
});

When('user enters the currency {string}', async ({}, currency) => {
  await subscriptionpage.entersubscriptioncurrency(currency);
});

When('user enters the Descriptionname {string}', async ({}, Descriptionname) => {
  await subscriptionpage.entersubscriptiondescription(Descriptionname);
});

When('user enters the subscription status {string}', async ({}, subscriptionstatus) => {
  await subscriptionpage.entersubscriptionstatus(subscriptionstatus);  
});

Then('user validates the subscription created with status {string}', async ({}, status) => {
  await subscriptionpage.clickcreateplanbutton();
  if(status=="failure"){
    const validationmessage = await subscriptionpage.plancodefield.evaluate((el) => el.validationMessage);
    console.log("Validation Message:", validationmessage);
    expect(validationmessage).toBe("Please fill out this field.");
  }
  else{
    await expect(subscriptionpage.successmessage).toBeVisible();
    const successmessage = await subscriptionpage.successmessage.textContent();
    console.log("Success Message:", successmessage);
  }

});

Given('user clicks edit button and validates the subscription edit page content', async ({}) => {
  await subscriptionpage.clickeditplanbutton()
  await expect(subscriptionpage.editheading).toBeVisible();
  const subscriptioneditpageheader = await subscriptionpage.editheading.textContent();
  console.log("Subscription Creation Page Content:", subscriptioneditpageheader);

});

Then('user validates the subscription updated with status {string}', async ({}, arg) => {
  await subscriptionpage.clicksavechangesbutton();
  if(status=="failure"){
    const validationmessage = await subscriptionpage.plancodefield.evaluate((el) => el.validationMessage);
    console.log("Validation Message:", validationmessage);
    expect(validationmessage).toBe("Please fill out this field.");
  }
  else{
    await expect(subscriptionpage.editsuccessmessage).toBeVisible();
    const successmessage = await subscriptionpage.editsuccessmessage.textContent();
    console.log("Success Message:", successmessage);
  }

});

When('user clicks delete button and validates the subscription delete confirmation message', async ({}) => {
 await subscriptionpage.clickdeleteplanbutton()
});

When('user cancel the  delete message subscription plan', async ({}) => {
    await subscriptionpage.clickcancelbutton()
 
});

When('user clicks on the confirm delete button and validates the subscription deleted confirmation message', async ({}) => {
  await subscriptionpage.clickdeleteplanbutton()
  await subscriptionpage.clickdeleteconfirmbutton()
});

Then('user validates the subscription deleted with status {string}', async ({}, arg) => {
 await expect(subscriptionpage.deletesucess).toBeVisible();
    const successmessage = await subscriptionpage.deletesucess.textContent();
    console.log("Success Message:", successmessage);
});


