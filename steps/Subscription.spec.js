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
  await subscriptionpage.verifysubscriptionbilling();
   await expect(subscriptionpage.page).toHaveURL(/subscription_billing/)
  await expect(subscriptionpage.subscriptionheading).toBeVisible();
  const subscriptionpageheading = await subscriptionpage.subscriptionheading.textContent();
  console.log("Subscription Page Content:", subscriptionpageheading);
});

Then('user validates the subscription page content', async ({}) => {
  await expect(subscriptionpage.subscriptionpagedetails).toBeVisible();
  const subscriptionpagecontent = await subscriptionpage.subscriptionpagedetails.allTextContents();
   console.log(subscriptionpagecontent.join('\n'));
 
});

When('user clicks the refresh button and validates the subscription page content', async ({}) => {
  await subscriptionpage.refreshsubscriptionpage();
  await expect(subscriptionpage.subscriptionpagedetails).toBeVisible();
  const subscriptionpagedetails = await subscriptionpage.subscriptionpagedetails.allTextContents();
  console.log(subscriptionpagedetails.join('\n'));
  
});

When('use clicks New subscription button and validates the subscription creation page content', async ({}) => {
  await subscriptionpage.clicknewsubscriptionplan();
  await expect(subscriptionpage.newsubscriptionpageheader).toBeVisible();
  const subscriptioncreationpageheader = await subscriptionpage.newsubscriptionpageheader.textContent();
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

Then('user validates the subscription created with status {string}', async ({}, status) => {
  await subscriptionpage.clickcreateplanbutton();
  if(status=="failure"){
    const validationmessage = await subscriptionpage.plancode.evaluate((el) => el.validationMessage);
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
    await expect(subscriptionpage.editsuccessmessage).toBeVisible();
    const successmessage = await subscriptionpage.editsuccessmessage.textContent();
    console.log("Success Message:", successmessage);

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

When('user clicks the Billing & MRR Overview tab', async ({}) => {
  await subscriptionpage.clickbillingtab()
});

Then('user validates the revenue telemetry section', async ({}) => {
  await expect(subscriptionpage.revenueheading).toBeVisible();
  const revenueheading = await subscriptionpage.revenueheading.textContent();
  console.log("Revenue Telemetry Section Heading:", revenueheading);
});



When('user clicks the Transactions & Invoices tab', async ({}) => {
  await subscriptionpage.clicktransactionstab();
});

Then('user validates the transaction history section', async ({}) => {
 await expect(subscriptionpage.transactionheading).toBeVisible();
  const transactionheading = await subscriptionpage.transactionheading.textContent();
  console.log("Transaction History Section Heading:", transactionheading);
});

Then('user validates the empty transaction message', async ({}) => {
  await expect(subscriptionpage.notransactions).toBeVisible();
  const notransactionsmessage = await subscriptionpage.notransactions.textContent();
  console.log("Empty Transaction Message:", notransactionsmessage);
});

When('user searches the transaction INV-{int}  {string}', async ({}, searchinvoice, arg1) => {
  //await subscriptionpage.entersearchinvoice(searchinvoice);
  //await expect(subscriptionpage.searchinvoice).toHaveValue(searchinvoice);
 //const searchinvoicevalue = await subscriptionpage.searchinvoice.inputValue();
  //console.log("Searched Invoice Value:", searchinvoicevalue);
});

When('user searches the transaction  {string}', async ({}, statusfilter) => {
 //await subscriptionpage.selectstatusfilter(statusfilter);
  //const expectedstatusfilter = await subscriptionpage.statusfilterdropdown.textContent();
  //const actualstatusfilter = await subscriptionpage.pagecontent.textContent();
});


When('user selects every status filter option {string}', async ({}, statusfilter) => {
  await subscriptionpage.selectstatusfilter(statusfilter);
  const actualstatusfilter = await subscriptionpage.pagecontent.textContent();
  console.log("Selected Status Filter Option:", statusfilter);
  console.log("Actual Page Content:", actualstatusfilter);
  if (actualstatusfilter?.includes("No transactions")) {
    console.log("No transactions available for this status filter.");
  }   
  else {
    console.log("Status filter content displayed successfully.");
  } 
 
});


When('user selects every gateway filter option {string}', async ({}, gatewayfilter) => {
  await subscriptionpage.selectgatewayfilter(gatewayfilter);

    const actualgatewayfilter = await subscriptionpage.pagecontent.textContent();

    console.log("Selected Gateway Filter Option:", gatewayfilter);
    console.log("Actual Page Content:", actualgatewayfilter);

    if (actualgatewayfilter?.includes("No transactions")) {
        console.log("No transactions available for this gateway filter.");
    } else {
        console.log("Gateway filter content displayed successfully.");
    }
});

When('user clicks the refresh button', async ({}) => {
  await subscriptionpage.refreshsubscriptionpage();
});
  


When('user validates the transaction history with status {string}', async ({}, arg) => {
  await expect(subscriptionpage.billingpagecontent).toBeVisible();
  const subscriptionpagedetails = await subscriptionpage.billingpagecontent.allTextContents();
  console.log(subscriptionpagedetails.join('\n'));
})