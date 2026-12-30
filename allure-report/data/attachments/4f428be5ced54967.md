# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Notification.feature.spec.js >> HRMS super Admin panel Notification module >> Verify Notification page content
- Location: .features-gen\features\Notification.feature.spec.js:11:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('//div[@class=\'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5\']')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('//div[@class=\'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5\']') with timeout 5000ms
  - waiting for locator('//div[@class=\'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5\']')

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
- textbox "Search templates..."
- text: Onboarding
- button "Active"
- button
- button
- heading "Welcome & Credentials Dispatch" [level=3]
- paragraph: "Subject: Welcome to {{company_name}} - Your HRMS Portal Credentials"
- text: "Hello {{employee_name}}, Your account has been created for {{company_name}} HRMS portal. Login URL: {{login_url}} Temporary Password: {{temporary_password}} Please change your password on initial sign in. {{employee_name}} {{company_name}} {{login_url}} {{temporary_password}} Channel: EMAIL 12/29/2026 Authentication"
- button "Active"
- button
- button
- heading "Security OTP Verification" [level=3]
- paragraph: "Subject: Your HRMS Platform Verification OTP: {{otp_code}}"
- text: "Hello {{employee_name}}, Your verification OTP is {{otp_code}}. This code is valid for 10 minutes. Do not share this code with anyone. {{employee_name}} {{otp_code}} Channel: EMAIL 12/29/2026 Payroll"
- button "Active"
- button
- button
- heading "Payslip Generation Notification" [level=3]
- paragraph: "Subject: Your Payslip for {{month}} {{year}} is Ready"
- text: "Hello {{employee_name}}, Your payslip for {{month}} {{year}} is now available for download. View payslip: {{payslip_url}} {{employee_name}} {{month}} {{year}} {{payslip_url}} Channel: EMAIL 12/29/2026"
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
  18  |   await expect(notificationpage.notificationheading).toBeVisible();
  19  |   const pageContent = await notificationpage.notificationheading.textContent();
  20  |   console.log("Notification Page Content:", pageContent);
  21  | });
  22  | 
  23  | When('user should see Notification table with all columns', async ({}) => {
  24  |     await expect(notificationpage.notificationpagedetails).toBeVisible();
  25  |     const tableContent = await notificationpage.notificationpagedetails.allTextContents();
  26  |     console.log(tableContent.join('\n'));
  27  |    
  28  | });
> 29  | 
      |                                                                                 ^ Error: expect(locator).toBeVisible() failed
  30  | When('user clicks the New template button and validates the New template page content', async ({}) => {
  31  |  await notificationpage.newnotificationbuttonclick();
  32  |  await expect(notificationpage.newnotificationpageheader).toBeVisible();
  33  |  const newTemplatePageContent = await notificationpage.newnotificationpageheader.textContent();
  34  |  console.log("New Template Page Content:", newTemplatePageContent);
  35  | });
  36  | 
  37  | //Then('user validates the searched notification details in the table {string}', async ({}, searchbox) => {
  38  |  // await notificationpage.searchnotification.fill(searchbox);
  39  |  // await expect(notificationpage.searchnotification).toHaveValue(searchbox);
  40  |  
  41  |   //if (searchbox) {
  42  |  // const searchValue = await notificationpage.searchnotificationtable.textContent();
  43  |  // console.log("Searched Notification Value:", searchValue);
  44  |  //}
  45  |  //else {
  46  |   //console.log("No search value provided.");
  47  |  //}
  48  | //});
  49  | 
  50  | When('user search the template name in search box {string}', async ({}, arg) => {
  51  |   await notificationpage.searchnotification.fill(arg);
  52  |   
  53  | });
  54  | 
  55  | Then('user validates the searched notification template details in the table {string}', async ({}, status) => {
  56  |   if(status === "failure") {
  57  |     const validationmessage = await notificationpage.noemailnotification.textContent();
  58  |     console.log("Validation Message:", validationmessage);
  59  |     expect(validationmessage).toContain("No EMAIL Templates Configured");
  60  | 
  61  |   }
  62  |   else {
  63  |     const searchValue = await notificationpage.searchnotificationtable.textContent();
  64  |     console.log("Searched Notification Value:", searchValue);
  65  |     expect(searchValue).toContain(arg);
  66  |   }
  67  | });
  68  | 
  69  | Then('user enters the templatename {string}', async ({}, templatename) => {
  70  |   await notificationpage.verifynotificationname(templatename);
  71  | });
  72  | 
  73  | When('user enters the category {string}', async ({}, category) => {
  74  |  await notificationpage.verifycategoryname(category);
  75  | });
  76  | 
  77  | When('user enters the Emailsubject {string}', async ({}, emailsubject) => {
  78  |   await notificationpage.verifyemailsubject(emailsubject);
  79  | });
  80  | When('user enters the messagecontent {string}', async ({}, messagecontent) => {
  81  |   await notificationpage.verifymessagecontent(messagecontent);
  82  | });
  83  | 
  84  | Then('user enters the Dynamicvariables {string}', async ({}, dynamicvariables) => {
  85  |   await notificationpage.verifydynamiccontent(dynamicvariables);
  86  | });
  87  | 
  88  | Then('user selects the next step button and validates the notification creation success message {string}', async ({}, successmessage) => {
  89  |   await notificationpage.clickcreatenotificationbutton();
  90  |   if (successmessage === "failure") {
  91  |     const validationmessage = await subscriptionpage.plancodefield.evaluate((el) => el.validationMessage);
  92  |         console.log("Validation Message:", validationmessage);
  93  |         expect(validationmessage).toBe("Please fill out this field.");
  94  |   }
  95  |   else {
  96  |     const successMessage = await notificationpage.successmessage.textContent();
  97  |     console.log("Notification Creation Success Message:", successMessage);
  98  |     expect(successMessage).toContain("Template created successfully");
  99  |   }
  100 | });
  101 | 
  102 | Then('user validates created notification template reflected in the list', async ({}) => {
  103 |  await notificationpage.searchnotification.fill("Employee Welcome Letter");
  104 |  await expect(notificationpage.searchnotification).toHaveValue("Employee Welcome Letter");
  105 |  const searchValue = await notificationpage.searchnotificationtable.textContent();
  106 |  console.log("Searched Notification Value:", searchValue);
  107 | });
  108 | 
  109 | 
  110 | When('user clicks edit button and validates the notification edit page content', async ({}) => {
  111 |  await notificationpage.clickeditnotificationbutton();
  112 |  await expect(notificationpage.editnotificationtext).toBeVisible();
  113 |  const editTemplatePageContent = await notificationpage.editnotificationtext.textContent();
  114 |  console.log("Edit Template Page Content:", editTemplatePageContent);
  115 | });
  116 | 
  117 | Then('user selects the next step button and validates the notification updated success message {string}', async ({}, arg) => {
  118 |     await notificationpage.clickcreatenotificationbutton();
  119 |     if (status === "failure") {
  120 |       const validationmessage = await subscriptionpage.plancodefield.evaluate((el) => el.validationMessage);
  121 |           console.log("Validation Message:", validationmessage);
  122 |           expect(validationmessage).toBe("Please fill out this field.");
  123 |     }
  124 |     else {
  125 |         const editSuccessMessage = await notificationpage.editsuccessmessage.textContent();
  126 |         console.log("Notification Edit Success Message:", editSuccessMessage);
  127 |         expect(editSuccessMessage).toContain("Template updated successfully");
  128 |     }
  129 | });
```