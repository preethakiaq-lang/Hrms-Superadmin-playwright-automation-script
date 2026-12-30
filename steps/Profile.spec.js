import { createBdd } from "playwright-bdd";
import { expect } from "allure-playwright";
import { Profilepage } from "../pages/Profilepage.js";
const { Given, When, Then, Before } = createBdd();

/** @type {Profilepage} */
let profilepage;

Before(async ({ page }) => {
  profilepage = new Profilepage(page);
});



When('user navigates to profile page', async ({}) => {
 await profilepage.verifyprofilebutton();
});

Then('user validates the profile page content', async ({}) => {
 await expect(profilepage.profileheading).toBeVisible();
 const pageContent = await profilepage.profileheading.textContent();
  console.log("Profile Page Content:", pageContent);
});

When('user clicks the page directories from navigation menu', async ({}) => {
 await profilepage.verifypagedirectoriesbutton();
});

Then('user validates the pagedirectories  page opened', async ({}) => {
   await expect(profilepage.page).toHaveURL(/user-directory/)
  await expect(profilepage.pagedirectoriesheading).toBeVisible();
  const pageContent = await profilepage.pagedirectoriesheading.textContent();
  console.log("Page Directories Page Content:", pageContent);
});

When('user opens system settings page from profile page', async ({}) => {
  await profilepage.verifysystemsettingsbutton();
  await expect(profilepage.systemsettingsheading).toBeVisible();
  const pageContent = await profilepage.systemsettingsheading.textContent();
  console.log("System Settings Page Content:", pageContent);
});

Then('user validates the system settings page content', async ({}) => {
   await expect(profilepage.page).toHaveURL(/settings_configuration/)
  await expect(profilepage.systemsettingsheading).toBeVisible();
  const pageContent = await profilepage.systemsettingsheading.textContent();
  console.log("System Settings Page Content:", pageContent);
});

When('user selects the Platform tab', async ({}) => {
 await profilepage.verifyplatformbutton();
});

Then('user enters the platform name {string}', async ({}, platformname) => {
  await profilepage.platformname.fill(platformname);
});

Then('user enters the platform URL {string}', async ({}, platformurl) => {
  await profilepage.platformurl.fill(platformurl);
});

Then('user enters the support email {string}', async ({}, supportemail) => {
  await profilepage.supportemail.fill(supportemail);
});

Then('user selects the time zone {string}', async ({}, timezone) => {
  await profilepage.timezone.selectOption(timezone);
});

Then('user selects the date format {string}', async ({}, dateformat) => {
 await profilepage.dateformat.fill(dateformat);
});
Then('user selects the default language {string}', async ({}, defaultlanguage) => {
 await profilepage.defaultlanguage.selectOption(defaultlanguage);
});

When('user clicks the Save Platform Settings button', async ({}) => {
  await profilepage.savebuttonplatform.click();
});

Then('user validates platform settings {string}', async ({}, platformsettingsmessage) => {
 await expect(profilepage.platformsettingsmessage).toBeVisible();
 const validationmessage = await profilepage.platformsettingsmessage.textContent();
 console.log("Validation Message:", validationmessage);
});

When('user selects the SMS tab', async ({}) => {
  await profilepage.verifysmsbutton();
});

Then('user selects the SMS provider {string}', async ({}, smsprovider) => {
    await profilepage.smsprovider.fill(smsprovider);
});

Then('user enters the sender phone number {string}', async ({}, senderphonenumber) => {
 await profilepage.senderphonenumber.fill(senderphonenumber);
});
Then('user enters the account SID {string}', async ({}, accountsid) => {
  await profilepage.accountsid.fill(accountsid);
});

Then('user enters the auth token {string}', async ({}, authtoken) => {
  await profilepage.authtoken.fill(authtoken);
});

Then('user changes SMS notifications to {string}', async ({}, smstoggle) => {
 //if (smstoggle === "enabled") {
 // await profilepage.smstogglebutton.check();
 //} else {
 //  await profilepage.smstogglebutton.uncheck();
 //}
});

When('user clicks the Save SMS Settings button', async ({}) => {
 await profilepage.savebuttonsms.click();
});



When('user selects the Payment tab', async ({}) => {
   await profilepage.verifypaymentbutton();
});
Then('user enters the Stripe publishable key {string}', async ({}, stripepublishablekey) => {
 await profilepage.stripepublishablekey.fill(stripepublishablekey);
});

Then('user enters the Stripe secret key {string}', async ({}, stripesecretkey) => {
  await profilepage.stripesecretkey.fill(stripesecretkey);
});

Then('user enters the Razorpay key ID {string}', async ({}, razorpaykeyid) => {
  await profilepage.razorpaykeyid.fill(razorpaykeyid);
});

Then('user enters the Razorpay key secret {string}', async ({}, razorpaykeysecret) => {
  await profilepage.razorpaykeysecret.fill(razorpaykeysecret);
});

Then('user enters the Razorpay webhook secret {string}', async ({}, razorpaywebhooksecret) => {
  await profilepage.razorpaywebhooksecret.fill(razorpaywebhooksecret);
});

Then('user enters the PayPal client ID {string}', async ({}, paypalclientid) => {
  await profilepage.paypalclientid.fill(paypalclientid);
});

Then('user enters the PayPal client secret {string}', async ({}, paypalclientsecret) => {
  await profilepage.paypalclientsecret.fill(paypalclientsecret);
});

When('user clicks the Save Payment Settings button', async ({}) => {
  await profilepage.savebuttonpayment.click();
});

Then('user validates payment settings {string}', async ({}, paymentsettingsmessage) => {
 await expect(profilepage.paymentsettingsmessage).toBeVisible();
 const validationmessage = await profilepage.paymentsettingsmessage.textContent();
 console.log("Validation Message:", validationmessage);
});

When('user selects the Storage tab', async ({}) => {
 await profilepage.verifystoragebutton();   
});

Then('user selects the storage provider {string}', async ({}, storageprovider) => {
  await profilepage.storageprovider.fill(storageprovider);
});

Then('user enters the bucket name {string}', async ({}, bucketname) => {
  await profilepage.bucketname.fill(bucketname);
});



Then('user enters the region {string}', async ({}, region) => {
  await profilepage.region.fill(region);
});

Then('user enters the CDN URL {string}', async ({}, cdnurl) => {
  await profilepage.cdnurl.fill(cdnurl);
});

Then('user enters the access key ID {string}', async ({}, accesskeyid) => {
  await profilepage.accesskeyid.fill(accesskeyid);
});

Then('user enters the secret access key {string}', async ({}, secretaccesskey) => {
  await profilepage.secretaccesskey.fill(secretaccesskey);
});

Then('user enters the maximum file size {string}', async ({}, maxfilesize) => {
  await profilepage.maxfilesize.fill(maxfilesize);
});

Then('user enters the allowed file types {string}', async ({}, allowedfiletypes) => {
  await profilepage.allowedfiletypes.fill(allowedfiletypes);
});

When('user clicks the Save Storage Settings button', async ({}) => {
  await profilepage.savebuttonstorage.click();
});



When('user selects the System tab', async ({}) => {
  await profilepage.verifysystembutton();
});
Then('user changes Maintenance Mode to  enable', async ({}) => {
  await profilepage.maintenancetogglebutton.click();
});

Then('user changes Allow New Registrations to enabled', async ({}) => {
  await profilepage.allownewregistrationtogglebutton.click();
});

Then('user changes Public API Access to enabled', async ({}) => {
  await profilepage.publicapiaccessToggle.click();
});

Then('user changes Email Notifications to  enabled', async ({}) => {
   await profilepage.emailnotificationtogglebutton.click();
});

Then('user changes SMS Notifications to enabled', async ({}) => {
   await profilepage.smsnotificationtogglebutton.click();
});

Then('user changes Enforce 2FA to enabled', async ({}) => {
   await profilepage.enforce2fatogglebutton.click();
});


When('user enters the subscription plancode  {string}', async ({}, subscriptionplancode) => {
 await profilepage.subscriptionplancode.fill(subscriptionplancode);
});

Then('user validates the subscription updated with editstatus {string}', async ({}, editstatus) => {
  await profilepage.savesystembutton.click();
});

When('user selects Email SMTP tab', async ({}) => {
  await profilepage.verifyemailbutton();
});

When('user enters SMTP host {string}', async ({}, host) => {
  await profilepage.smtphost.fill(host);
});

When('user enters SMTP port {string}', async ({}, port) => {
  await profilepage.smtpport.fill(port);
});

When('user enters SMTP username {string}', async ({}, username) => {
  await profilepage.smtpusername.fill(username);
});

When('user enters SMTP password {string}', async ({}, password) => {
  await profilepage.smtppassword.fill(password);
});

When('user enters From Email {string}', async ({}, fromemail) => {
  await profilepage.fromemail.fill(fromemail);
});

When('user enters From Name {string}', async ({}, fromname) => {
  await profilepage.fromname.fill(fromname);
});

When('user clicks on Save SMTP Settings button', async ({}) => {
  await profilepage.savesmtpsettingsbutton.click();
});
When('user selects Branding tab', async ({}) => {
  await profilepage.brandingbutton.click();
});

When('user enters primary color {string}', async ({}, color) => {
  await profilepage.primarycolor.fill(color);
});

When('user enters secondary color {string}', async ({}, color) => {
  await profilepage.secondarycolor.fill(color);
});

When('user enters accent color {string}', async ({}, color) => {
  await profilepage.accentcolor.fill(color);
});

When('user enters platform logo URL {string}', async ({}, url) => {
  await profilepage.platformlogourl.fill(url);
});

When('user enters favicon URL {string}', async ({}, url) => {
  await profilepage.faviconurl.fill(url);
});

When('user enters login banner URL {string}', async ({}, url) => {
  await profilepage.loginbannerurl.fill(url);
});

When('user clicks on Save Branding Settings button', async ({}) => {
  await profilepage.savebrandingsettingsbutton.click();
});

Given('user clicks signout from platform', async ({}) => {
 await profilepage.verifysignoutbutton() 
});

When('user validates superadmin logout successfully', async ({page}) => {
   await expect(page).toHaveURL(/adminlogin/)
 await expect(page).toHaveTitle('hrms-super-admin')
});
