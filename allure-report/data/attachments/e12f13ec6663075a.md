# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Notification.feature.spec.js >> HRMS super Admin panel Notification module >> verify notification template cfreation >> Example #2
- Location: .features-gen\features\Notification.feature.spec.js:49:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { level: 3 }).filter({ hasText: 'Test Template' }).first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { level: 3 }).filter({ hasText: 'Test Template' }).first() with timeout 5000ms
  - waiting for getByRole('heading', { level: 3 }).filter({ hasText: 'Test Template' }).first()

```

```yaml
- region "Notifications Alt+T"
- navigation:
  - button "Toggle Sidebar"
  - text: HRMS Platform Super Admin
  - textbox "Search tenants, subscriptions, modules..."
  - text: Cluster Healthy
  - button "Notifications"
  - button "S superadmin@hrms.com Root Administrator"
- complementary:
  - text: Super Admin Platform Console
  - textbox "Search navigation..."
  - link "Global Dashboard":
    - /url: /dashboard
  - link "Tenant Management":
    - /url: /tenant
  - button "Users & Roles"
  - link "Subscription & Billing":
    - /url: /subscription_billing
  - link "Notification Templates":
    - /url: /notification_templates
  - link "Analytics & Reports":
    - /url: /analytics_reports
  - link "Support & Feedback":
    - /url: /support_feedback
  - text: Services Online 13/13
- heading "Notification & Document Templates" [level=1]
- paragraph: Configure system-wide message templates and dynamic token injections for automated communications
- button "New Template"
- button "Email Templates"
- button "SMS Templates"
- textbox "Search templates...": Test Template
- heading "No EMAIL Templates Configured" [level=3]
- paragraph: Create your first message template to enable automated platform notifications.
- button "Create Template"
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
  18  |   //await expect(this.page).toHaveURL(/notification_templates/)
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
  57  | Then('user validates the searched notification template details {string} in the table {string}', async ({}, searchbox, status) => {
  58  |   if(status === "failure") {
  59  |     await expect(notificationpage.searchnotification).toHaveValue(searchbox);
  60  |     await expect(notificationpage.notificationpagedetails).toBeVisible();
  61  |   }
  62  |   else {
  63  |     await expect(notificationpage.searchnotification).toHaveValue(searchbox);
> 64  |     await expect(notificationpage.searchnotificationtable.filter({ hasText: searchbox }).first()).toBeVisible();
      |                                                                                                   ^ Error: expect(locator).toBeVisible() failed
  65  |   }
  66  | });
  67  | 
  68  | Then('user enters the templatename {string}', async ({}, templatename) => {
  69  |   await notificationpage.verifynotificationname(templatename);
  70  | });
  71  | 
  72  | When('user enters the category {string}', async ({}, category) => {
  73  |  await notificationpage.verifycategoryname(category);
  74  | });
  75  | 
  76  | When('user enters the Emailsubject {string}', async ({}, emailsubject) => {
  77  |   await notificationpage.verifyemailsubject(emailsubject);
  78  | });
  79  | When('user enters the messagecontent {string}', async ({}, messagecontent) => {
  80  |   await notificationpage.verifymessagecontent(messagecontent);
  81  | });
  82  | 
  83  | Then('user enters the Dynamicvariables {string}', async ({}, dynamicvariables) => {
  84  |   await notificationpage.verifydynamiccontent(dynamicvariables);
  85  | });
  86  | 
  87  | Then('user selects the next step button and validates the notification creation success message {string}', async ({}, successmessage) => {
  88  |   await notificationpage.clickcreatenotificationbutton();
  89  |   if (successmessage === "failure") {
  90  |     const validationmessage = await notificationpage.notificationname.evaluate((el) => el.validationMessage);
  91  |         console.log("Validation Message:", validationmessage);
  92  |         expect(validationmessage).toBe("Please fill in this field.");
  93  |   }
  94  |   else {
  95  |     const successMessage = await notificationpage.successmessage.textContent();
  96  |     console.log("Notification Creation Success Message:", successMessage);
  97  |     expect(successMessage).toContain("Template created successfully");
  98  |   }
  99  | });
  100 | 
  101 | Then('user validates created notification template reflected in the list', async ({}) => {
  102 |  await notificationpage.searchnotification.fill("Employee Welcome Letter");
  103 |  await expect(notificationpage.searchnotification).toHaveValue("Employee Welcome Letter");
  104 |  const searchValue = await notificationpage.searchnotificationtable.textContent();
  105 |  console.log("Searched Notification Value:", searchValue);
  106 | });
  107 | 
  108 | 
  109 | When('user clicks edit button and validates the notification edit page content', async ({}) => {
  110 |  await notificationpage.clickeditnotificationbutton();
  111 |  await expect(notificationpage.editnotificationtext).toBeVisible();
  112 |  const editTemplatePageContent = await notificationpage.editnotificationtext.textContent();
  113 |  console.log("Edit Template Page Content:", editTemplatePageContent);
  114 | });
  115 | 
  116 | Then('user selects the next step button and validates the notification updated success message {string}', async ({}, status) => {
  117 |     await notificationpage.clickcreatenotificationbutton();
  118 |     if (status === "failure") {
  119 |       const validationmessage = await notificationpage.notificationname.evaluate((el) => el.validationMessage);
  120 |           console.log("Validation Message:", validationmessage);
  121 |           expect(validationmessage).toBe("Please fill out this field.");
  122 |     }
  123 |     else {
  124 |         const editSuccessMessage = await notificationpage.editsuccessmessage.textContent();
  125 |         console.log("Notification Edit Success Message:", editSuccessMessage);
  126 |         expect(editSuccessMessage).toContain("Template updated successfully");
  127 |     }
  128 | });
  129 | 
  130 | When('user clicks delete button and validates the notification delete confirmation message', async ({}) => {
  131 |     await notificationpage.clickdeletenotificationiconbutton();
  132 |     await dialog.dismiss();
  133 | const deleteConfirmationMessage = await notificationpage.deletesucess.textContent();
  134 | console.log("Notification Delete Confirmation Message:", deleteConfirmationMessage);
  135 | expect(deleteConfirmationMessage).toContain("Template deleted successfully");
  136 | }
  137 | 
  138 | );
  139 | When(' user selects the next step button and validates the notification updated success message', async ({}, status) => {
  140 | await notificationpage.clickcreatenotificationbutton();
  141 | if (status === "failure") {
  142 |   const validationmessage = await notificationpage.notificationname.evaluate((el) => el.validationMessage);
  143 |         console.log("Validation Message:", validationmessage);
  144 |         expect(validationmessage).toBe("Please fill out this field.");
  145 | }
  146 | else {
  147 |     const editSuccessMessage = await notificationpage.editsuccessmessage.textContent();
  148 |     console.log("Notification Edit Success Message:", editSuccessMessage);
  149 |     expect(editSuccessMessage).toContain("Template updated successfully");
  150 | }
  151 | });
```