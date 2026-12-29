# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Notification.feature.spec.js >> HRMS super Admin panel Notification module >> Creating new notification template >> Example #1
- Location: .features-gen\features\Notification.feature.spec.js:19:9

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Please fill out this field."
Received: "Fill out this field"
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - region "Notifications Alt+T"
  - generic [ref=e3]:
    - navigation [ref=e4]:
      - generic [ref=e5]:
        - generic [ref=e6]:
          - button "Toggle Sidebar" [ref=e7] [cursor=pointer]
          - generic [ref=e9]:
            - generic [ref=e10]: HRMS
            - generic [ref=e11]: Platform Super Admin
        - textbox "Search tenants, subscriptions, modules..." [ref=e16]
        - generic [ref=e17]:
          - generic [ref=e18]: Cluster Healthy
          - button "Notifications" [ref=e21] [cursor=pointer]
          - button "S superadmin@hrms.com Root Administrator" [ref=e26] [cursor=pointer]:
            - generic [ref=e27]: S
            - generic [ref=e28]:
              - generic [ref=e29]: superadmin@hrms.com
              - generic [ref=e30]: Root Administrator
    - generic [ref=e33]:
      - complementary [ref=e35]:
        - generic [ref=e36]:
          - generic [ref=e42]:
            - generic [ref=e43]: Super Admin
            - generic [ref=e44]: Platform Console
          - textbox "Search navigation..." [ref=e50]
        - generic [ref=e51]:
          - link "Global Dashboard" [ref=e52]:
            - /url: /dashboard
          - link "Tenant Management" [ref=e59]:
            - /url: /tenant
          - button "Users & Roles" [ref=e66] [cursor=pointer]
          - link "Subscription & Billing" [ref=e76]:
            - /url: /subscription_billing
          - link "Notification Templates" [ref=e82]:
            - /url: /notification_templates
          - link "Analytics & Reports" [ref=e87]:
            - /url: /analytics_reports
          - link "Support & Feedback" [ref=e91]:
            - /url: /support_feedback
        - generic [ref=e97]:
          - generic [ref=e98]: Services Online
          - generic [ref=e101]: 13/13
      - generic [ref=e104]:
        - generic [ref=e105]:
          - generic [ref=e106]:
            - heading "Notification & Document Templates" [level=1] [ref=e107]
            - paragraph [ref=e111]: Configure system-wide message templates and dynamic token injections for automated communications
          - button "New Template" [ref=e112] [cursor=pointer]
        - generic [ref=e114]:
          - button "Email Templates" [ref=e115] [cursor=pointer]
          - button "SMS Templates" [ref=e119] [cursor=pointer]
        - textbox "Search templates..." [ref=e127]
        - generic [ref=e128]:
          - generic [ref=e129]:
            - generic [ref=e130]:
              - generic [ref=e131]:
                - generic [ref=e132]: Onboarding
                - generic [ref=e133]:
                  - button "Active" [ref=e134]
                  - button [ref=e138]
                  - button [ref=e141]
              - heading "Welcome & Credentials Dispatch" [level=3] [ref=e145]
              - paragraph [ref=e146]: "Subject: Welcome to {{company_name}} - Your HRMS Portal Credentials"
              - generic [ref=e147]: "Hello {{employee_name}}, Your account has been created for {{company_name}} HRMS portal. Login URL: {{login_url}} Temporary Password: {{temporary_password}} Please change your password on initial sign in."
              - generic [ref=e148]:
                - generic [ref=e149]: "{{employee_name}}"
                - generic [ref=e150]: "{{company_name}}"
                - generic [ref=e151]: "{{login_url}}"
                - generic [ref=e152]: "{{temporary_password}}"
            - generic [ref=e153]:
              - generic [ref=e154]: "Channel: EMAIL"
              - generic [ref=e155]: 12/29/2026
          - generic [ref=e156]:
            - generic [ref=e157]:
              - generic [ref=e158]:
                - generic [ref=e159]: Authentication
                - generic [ref=e160]:
                  - button "Active" [ref=e161]
                  - button [ref=e165]
                  - button [ref=e168]
              - heading "Security OTP Verification" [level=3] [ref=e172]
              - paragraph [ref=e173]: "Subject: Your HRMS Platform Verification OTP: {{otp_code}}"
              - generic [ref=e174]: "Hello {{employee_name}}, Your verification OTP is {{otp_code}}. This code is valid for 10 minutes. Do not share this code with anyone."
              - generic [ref=e175]:
                - generic [ref=e176]: "{{employee_name}}"
                - generic [ref=e177]: "{{otp_code}}"
            - generic [ref=e178]:
              - generic [ref=e179]: "Channel: EMAIL"
              - generic [ref=e180]: 12/29/2026
          - generic [ref=e181]:
            - generic [ref=e182]:
              - generic [ref=e183]:
                - generic [ref=e184]: Payroll
                - generic [ref=e185]:
                  - button "Active" [ref=e186]
                  - button [ref=e190]
                  - button [ref=e193]
              - heading "Payslip Generation Notification" [level=3] [ref=e197]
              - paragraph [ref=e198]: "Subject: Your Payslip for {{month}} {{year}} is Ready"
              - generic [ref=e199]: "Hello {{employee_name}}, Your payslip for {{month}} {{year}} is now available for download. View payslip: {{payslip_url}}"
              - generic [ref=e200]:
                - generic [ref=e201]: "{{employee_name}}"
                - generic [ref=e202]: "{{month}}"
                - generic [ref=e203]: "{{year}}"
                - generic [ref=e204]: "{{payslip_url}}"
            - generic [ref=e205]:
              - generic [ref=e206]: "Channel: EMAIL"
              - generic [ref=e207]: 12/29/2026
        - generic [ref=e209]:
          - generic [ref=e210]:
            - heading "Create Notification Template" [level=3] [ref=e211]
            - button [ref=e212]
          - generic [ref=e216]:
            - generic [ref=e217]:
              - generic [ref=e218]: Template Name
              - textbox "e.g. Employee Welcome Letter" [active] [ref=e219]
            - generic [ref=e220]:
              - generic [ref=e221]: Category
              - textbox "e.g. Onboarding, Security, Payroll" [ref=e222]: Test Category
            - generic [ref=e223]:
              - generic [ref=e224]: Email Subject
              - 'textbox "e.g. Welcome to {{company_name}}" [ref=e225]'
            - generic [ref=e226]:
              - generic [ref=e227]: Message Content
              - textbox "Type message content with dynamic variable placeholders..." [ref=e228]
            - generic [ref=e229]:
              - generic [ref=e230]: Dynamic Variables (Comma-separated)
              - 'textbox "{{employee_name}}, {{company_name}}, {{otp_code}}" [ref=e231]'
            - generic [ref=e232]:
              - button "Cancel" [ref=e233]
              - button "Save Template" [ref=e234] [cursor=pointer]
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
  64  |     await expect(notificationpage.searchnotificationtable.filter({ hasText: searchbox }).first()).toBeVisible();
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
> 92  |         expect(validationmessage).toBe("Please fill out this field.");
      |                                   ^ Error: expect(received).toBe(expected) // Object.is equality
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
  130 | When('user clicks delete button and validates the notification delete confirmation message', async ({ page }) => {
  131 |     page.once("dialog", async (dialog) => {
  132 |       await dialog.accept();
  133 |     });
  134 |     await notificationpage.clickdeletenotificationiconbutton();
  135 |     await expect(notificationpage.deletenotificationiconbutton).toBeVisible();
  136 | });
  137 | 
  138 | When('user clicks on the confirm delete button and validates the notification deleted confirmation message', async ({}) => {
  139 |     console.log("Notification template deleted successfully.");
  140 | });
  141 | When(' user selects the next step button and validates the notification updated success message', async ({}, status) => {
  142 | await notificationpage.clickcreatenotificationbutton();
  143 | if (status === "failure") {
  144 |   const validationmessage = await notificationpage.notificationname.evaluate((el) => el.validationMessage);
  145 |         console.log("Validation Message:", validationmessage);
  146 |         expect(validationmessage).toBe("Please fill out this field.");
  147 | }
  148 | else {
  149 |     const editSuccessMessage = await notificationpage.editsuccessmessage.textContent();
  150 |     console.log("Notification Edit Success Message:", editSuccessMessage);
  151 |     expect(editSuccessMessage).toContain("Template updated successfully");
  152 | }
  153 | });
```