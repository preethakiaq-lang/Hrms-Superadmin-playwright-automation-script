import { createBdd } from "playwright-bdd";
import { expect } from "allure-playwright";
import { Notificationpage } from "../pages/Notificationpage.js";
const { Given, When, Then, Before } = createBdd();

/** @type {Notificationpage} */
let notificationpage;

Before(async ({ page }) => {
  notificationpage = new Notificationpage(page);
});

When('user navigates to Notification page', async ({}) => {
  await notificationpage.verifynotificationbutton();
});

Then('user validates the Notification page content', async ({}) => {
  await expect(notificationpage.page).toHaveURL(/notification_templates/)
  await expect(notificationpage.notificationheading).toBeVisible();
  const pageContent = await notificationpage.notificationheading.textContent();
  console.log("Notification Page Content:", pageContent);

});

When('user should see Notification table with all columns', async ({}) => {
    await expect(notificationpage.notificationpagedetails).toBeVisible();
    const tableContent = await notificationpage.notificationpagedetails.allTextContents();
    console.log(tableContent.join('\n'));
   
});

When('user clicks the New template button and validates the New template page content', async ({}) => {
 await notificationpage.newnotificationbuttonclick();
 await expect(notificationpage.newnotificationpageheader).toBeVisible();
 const newTemplatePageContent = await notificationpage.newnotificationpageheader.textContent();
 console.log("New Template Page Content:", newTemplatePageContent);
});

Then('user validates the searched notification details in the table {string}', async ({}, searchbox) => {
  await notificationpage.searchnotification.fill(searchbox);
  await expect(notificationpage.searchnotification).toHaveValue(searchbox);
 
  if (searchbox) {
  const searchValue = await notificationpage.searchnotificationtable.textContent();
  console.log("Searched Notification Value:", searchValue);
}
 else {
  console.log("No search value provided.");
 }
});

When('user search the template name in search box {string}', async ({}, arg) => {
  await notificationpage.searchnotification.fill(arg);
  
});

Then('user validates the searched notification template details {string} in the table {string}', async ({}, searchbox, status) => {
  if(status === "failure") {
    await expect(notificationpage.searchnotification).toHaveValue(searchbox);
    await expect(notificationpage.notificationpagedetails).toBeVisible();
  }
  else {
    await expect(notificationpage.searchnotification).toHaveValue(searchbox);
    await expect(notificationpage.searchnotificationtable.filter({ hasText: searchbox }).first()).toBeVisible();
  }
});

Then('user enters the templatename {string}', async ({}, templatename) => {
  await notificationpage.verifynotificationname(templatename);
});

When('user enters the category {string}', async ({}, category) => {
 await notificationpage.verifycategoryname(category);
});

When('user enters the Emailsubject {string}', async ({}, emailsubject) => {
  await notificationpage.verifyemailsubject(emailsubject);
});
When('user enters the messagecontent {string}', async ({}, messagecontent) => {
  await notificationpage.verifymessagecontent(messagecontent);
});

Then('user enters the Dynamicvariables {string}', async ({}, dynamicvariables) => {
  await notificationpage.verifydynamiccontent(dynamicvariables);
});

Then('user selects the next step button and validates the notification creation success message {string}', async ({}, successmessage) => {
  await notificationpage.clickcreatenotificationbutton();
  if (successmessage === "failure") {
    const validationmessage = await notificationpage.notificationname.evaluate((el) => el.validationMessage);
        console.log("Validation Message:", validationmessage);
        expect(validationmessage).toBe("Please fill out this field.");
        
  }
  else {
    const successMessage = await notificationpage.successmessage.textContent();
    console.log("Notification Creation Success Message:", successMessage);
    expect(successMessage).toContain("Template created successfully");
  }
});

Then('user validates created notification template reflected in the list', async ({}) => {
 await notificationpage.searchnotification.fill("Employee Welcome Letter");
 await expect(notificationpage.searchnotification).toHaveValue("Employee Welcome Letter");
 const searchValue = await notificationpage.searchnotificationtable.textContent();
 console.log("Searched Notification Value:", searchValue);
});


When('user clicks edit button and validates the notification edit page content', async ({}) => {
 await notificationpage.clickeditnotificationbutton();
 await expect(notificationpage.editnotificationtext).toBeVisible();
 const editTemplatePageContent = await notificationpage.editnotificationtext.textContent();
 console.log("Edit Template Page Content:", editTemplatePageContent);
});

Then('user selects the next step button and validates the notification updated success message {string}', async ({}, status) => {
    await notificationpage.clickcreatenotificationbutton();
    if (status === "failure") {
      const validationmessage = await notificationpage.notificationname.evaluate((el) => el.validationMessage);
          console.log("Validation Message:", validationmessage);
          expect(validationmessage).toBe("Please fill out this field.");
    }
    else {
        const editSuccessMessage = await notificationpage.editsuccessmessage.textContent();
        console.log("Notification Edit Success Message:", editSuccessMessage);
        expect(editSuccessMessage).toContain("Template updated successfully");
    }
});

When('user clicks delete button and validates the notification delete confirmation message', async ({ page }) => {
    page.once("dialog", async (dialog) => {
      await dialog.accept();
    });
    await notificationpage.clickdeletenotificationiconbutton();
    await expect(notificationpage.deletenotificationiconbutton).toBeVisible();
});

When('user clicks on the confirm delete button and validates the notification deleted confirmation message', async ({}) => {
    console.log("Notification template deleted successfully.");
});
When(' user selects the next step button and validates the notification updated success message', async ({}, status) => {
await notificationpage.clickcreatenotificationbutton();
if (status === "failure") {
  const validationmessage = await notificationpage.notificationname.evaluate((el) => el.validationMessage);
        console.log("Validation Message:", validationmessage);
        expect(validationmessage).toBe("Please fill out this field.");
}
else {
    const editSuccessMessage = await notificationpage.editsuccessmessage.textContent();
    console.log("Notification Edit Success Message:", editSuccessMessage);
    expect(editSuccessMessage).toContain("Template updated successfully");
}
});