import { createBdd } from "playwright-bdd";
import { LoginPage } from "../pages/LoginPage";
import { expect } from "allure-playwright";



const { Given, When, Then, Before } = createBdd();

/** @type {LoginPage} */
let loginPage;

Before(async ({ page }) => {
  loginPage = new LoginPage(page);
});


Given('User is on  super admin login page', async ({page}) => {
 await loginPage.navigateToLoginPage()
 await expect(page).toHaveURL(/adminlogin/)
 await expect(page).toHaveTitle('hrms-super-admin')
});

When('User enters super admin Email id {string}', async ({}, Emailid) => {
  await loginPage.enterEmailid(Emailid)
  await expect(loginPage.emailIdInput).toHaveValue(Emailid)
});

When('user enters super admin password {string}', async ({}, Password) => {
  await loginPage.enterPassword(Password)
  await expect(loginPage.passwordInput).toHaveValue(Password)

 
});

When('user clicks Remember session', async ({}) => {
 await loginPage.remembersessioncheck()
});


  Then('user validates the login functionality {string}', async ({page}, status) => {
 await loginPage.clickSignInbutton()
    switch (status.trim().toLowerCase()) {
      case 'emptyfailure':
        await expect(loginPage.page).toHaveURL(/adminlogin/)
        const validationmessage = await loginPage.emailIdInput.evaluate((el) => el.validationMessage);
                console.log("Validation Message:", validationmessage);
                expect(validationmessage).toBe("Please fill out this field.");
        break;
      case 'failure':
        await expect(loginPage.page).toHaveURL(/adminlogin/)
        await expect(loginPage.errormessage).toBeVisible()
        const errormessage = await loginPage.errormessage.textContent()
        console.log('Error message displayed:' + errormessage)

        break;
  
      case 'success':
        await expect(loginPage.page).toHaveURL(/dashboard/)
        await expect(loginPage.page).toHaveTitle('hrms-super-admin')
        break;
      default:
        throw new Error(`Unknown status: ${status}`);
    }

    
});

Then('user validates the visible eye symbol of password', async ({}) => {
  await loginPage.showPassword()
 await expect(loginPage.passwordInput).toHaveAttribute("type", "text")
  console.log("visible password after clicking eye symbol")
});




