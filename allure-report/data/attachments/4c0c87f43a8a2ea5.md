# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Notification.feature.spec.js >> HRMS super Admin panel Notification module >> verify notification template cfreation >> Example #1
- Location: .features-gen\features\Notification.feature.spec.js:41:9

# Error details

```
Error: locator.fill: Test ended.
Call log:
  - waiting for locator('//input[@placeholder=\'Search notification templates\']')

```

# Test source

```ts
  1   | import { createBdd } from "playwright-bdd";
  2   | import { expect } from "allure-playwright";
  3   | import { Notificationpage } from "../pages/Notificationpage.js";
  4   | const { Given, When, Then, Before } = createBdd();
  5   | 
  6   | /** @type {Notificationpage} */
  7   | let notificationpage;
  8   | 
  9   | Before(async ({ page }) => {
  10  |   notificationpage = new Notificationpage(page);
  11  | });
  12  | 
  13  | When('user navigates to Notification page', async ({}) => {
  14  |   await notificationpage.verifynotificationbutton();
  15  | });
  16  | 
  17  | Then('user validates the Notification page content', async ({}) => {
  18  |   await expect(this.page).toHaveURL(/notification_templates/)
  19  |   await expect(notificationpage.notificationheading).toBeVisible();
  20  |   const pageContent = await notificationpage.notificationheading.textContent();
  21  |   console.log("Notification Page Content:", pageContent);
  22  | 
  23  | });
  24  | 
  25  | When('user should see Notification table with all columns', async ({}) => {
  26  |     await expect(notificationpage.notificationpagedetails).toBeVisible();
  27  |     const tableContent = await notificationpage.notificationpagedetails.allTextContents();
  28  |     console.log(tableContent.join('\n'));
  29  |    
  30  | });
  31  | 
  32  | When('user clicks the New template button and validates the New template page content', async ({}) => {
  33  |  await notificationpage.newnotificationbuttonclick();
  34  |  await expect(notificationpage.newnotificationpageheader).toBeVisible();
  35  |  const newTemplatePageContent = await notificationpage.newnotificationpageheader.textContent();
  36  |  console.log("New Template Page Content:", newTemplatePageContent);
  37  | });
  38  | 
  39  | //Then('user validates the searched notification details in the table {string}', async ({}, searchbox) => {
  40  |  // await notificationpage.searchnotification.fill(searchbox);
  41  |  // await expect(notificationpage.searchnotification).toHaveValue(searchbox);
  42  |  
  43  |   //if (searchbox) {
  44  |  // const searchValue = await notificationpage.searchnotificationtable.textContent();
  45  |  // console.log("Searched Notification Value:", searchValue);
  46  |  //}
  47  |  //else {
  48  |   //console.log("No search value provided.");
  49  |  //}
  50  | //});
  51  | 
  52  | When('user search the template name in search box {string}', async ({}, arg) => {
  53  |   await notificationpage.searchnotification.fill(arg);
  54  |   
  55  | });
  56  | 
  57  | Then('user validates the searched notification template details in the table {string}', async ({}, status) => {
  58  |   if(status === "failure") {
  59  |     const validationmessage = await notificationpage.noemailnotification.textContent();
  60  |     console.log("Validation Message:", validationmessage);
  61  |     expect(validationmessage).toContain("No EMAIL Templates Configured");
  62  | 
  63  |   }
  64  |   else {
  65  |     const searchValue = await notificationpage.searchnotificationtable.textContent();
  66  |     console.log("Searched Notification Value:", searchValue);
  67  |     expect(searchValue).toContain(arg);
  68  |   }
  69  | });
  70  | 
  71  | Then('user enters the templatename {string}', async ({}, templatename) => {
  72  |   await notificationpage.verifynotificationname(templatename);
  73  | });
  74  | 
  75  | When('user enters the category {string}', async ({}, category) => {
  76  |  await notificationpage.verifycategoryname(category);
  77  | });
  78  | 
  79  | When('user enters the Emailsubject {string}', async ({}, emailsubject) => {
  80  |   await notificationpage.verifyemailsubject(emailsubject);
  81  | });
  82  | When('user enters the messagecontent {string}', async ({}, messagecontent) => {
  83  |   await notificationpage.verifymessagecontent(messagecontent);
  84  | });
  85  | 
  86  | Then('user enters the Dynamicvariables {string}', async ({}, dynamicvariables) => {
  87  |   await notificationpage.verifydynamiccontent(dynamicvariables);
  88  | });
  89  | 
  90  | Then('user selects the next step button and validates the notification creation success message {string}', async ({}, successmessage) => {
  91  |   await notificationpage.clickcreatenotificationbutton();
  92  |   if (successmessage === "failure") {
  93  |     const validationmessage = await subscriptionpage.plancodefield.evaluate((el) => el.validationMessage);
  94  |         console.log("Validation Message:", validationmessage);
  95  |         expect(validationmessage).toBe("Please fill out this field.");
> 96  |   }
      |                                             ^ Error: locator.fill: Test ended.
  97  |   else {
  98  |     const successMessage = await notificationpage.successmessage.textContent();
  99  |     console.log("Notification Creation Success Message:", successMessage);
  100 |     expect(successMessage).toContain("Template created successfully");
  101 |   }
  102 | });
  103 | 
  104 | Then('user validates created notification template reflected in the list', async ({}) => {
  105 |  await notificationpage.searchnotification.fill("Employee Welcome Letter");
  106 |  await expect(notificationpage.searchnotification).toHaveValue("Employee Welcome Letter");
  107 |  const searchValue = await notificationpage.searchnotificationtable.textContent();
  108 |  console.log("Searched Notification Value:", searchValue);
  109 | });
  110 | 
  111 | 
  112 | When('user clicks edit button and validates the notification edit page content', async ({}) => {
  113 |  await notificationpage.clickeditnotificationbutton();
  114 |  await expect(notificationpage.editnotificationtext).toBeVisible();
  115 |  const editTemplatePageContent = await notificationpage.editnotificationtext.textContent();
  116 |  console.log("Edit Template Page Content:", editTemplatePageContent);
  117 | });
  118 | 
  119 | Then('user selects the next step button and validates the notification updated success message {string}', async ({}, arg) => {
  120 |     await notificationpage.clickcreatenotificationbutton();
  121 |     if (status === "failure") {
  122 |       const validationmessage = await subscriptionpage.plancodefield.evaluate((el) => el.validationMessage);
  123 |           console.log("Validation Message:", validationmessage);
  124 |           expect(validationmessage).toBe("Please fill out this field.");
  125 |     }
  126 |     else {
  127 |         const editSuccessMessage = await notificationpage.editsuccessmessage.textContent();
  128 |         console.log("Notification Edit Success Message:", editSuccessMessage);
  129 |         expect(editSuccessMessage).toContain("Template updated successfully");
  130 |     }
  131 | });
  132 | 
  133 | When('user clicks delete button and validates the notification delete confirmation message', async ({}) => {
  134 |     await notificationpage.clickdeletenotificationiconbutton();
  135 |     await dialog.dismiss();
  136 | const deleteConfirmationMessage = await notificationpage.deletesucess.textContent();
  137 | console.log("Notification Delete Confirmation Message:", deleteConfirmationMessage);
  138 | expect(deleteConfirmationMessage).toContain("Template deleted successfully");
  139 | }
  140 | 
  141 | );
  142 | When(' user selects the next step button and validates the notification updated success message', async ({}, arg) => {
  143 | await notificationpage.clickcreatenotificationbutton();
  144 | if (status === "failure") {
  145 |   const validationmessage = await subscriptionpage.plancodefield.evaluate((el) => el.validationMessage);
  146 |         console.log("Validation Message:", validationmessage);
  147 |         expect(validationmessage).toBe("Please fill out this field.");
  148 | }
  149 | else {
  150 |     const editSuccessMessage = await notificationpage.editsuccessmessage.textContent();
  151 |     console.log("Notification Edit Success Message:", editSuccessMessage);
  152 |     expect(editSuccessMessage).toContain("Template updated successfully");
  153 | }
  154 | });
```