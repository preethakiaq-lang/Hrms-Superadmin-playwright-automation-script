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
Received: "Please fill in this field."
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - region "Notifications Alt+T":
    - alert [ref=e4]:
      - text: Welcome back, Super Admin!
      - button "close" [ref=e8] [cursor=pointer]
      - progressbar "notification timer" [ref=e13]
  - generic [ref=e14]:
    - navigation [ref=e15]:
      - generic [ref=e16]:
        - generic [ref=e17]:
          - button "Toggle Sidebar" [ref=e18] [cursor=pointer]
          - generic [ref=e20]:
            - generic [ref=e21]: HRMS
            - generic [ref=e22]: Platform Super Admin
        - textbox "Search tenants, subscriptions, modules..." [ref=e27]
        - generic [ref=e28]:
          - generic [ref=e29]: Cluster Healthy
          - button "Notifications" [ref=e32] [cursor=pointer]
          - button "S superadmin@hrms.com Root Administrator" [ref=e37] [cursor=pointer]:
            - generic [ref=e38]: S
            - generic [ref=e39]:
              - generic [ref=e40]: superadmin@hrms.com
              - generic [ref=e41]: Root Administrator
    - generic [ref=e44]:
      - complementary [ref=e46]:
        - generic [ref=e47]:
          - generic [ref=e53]:
            - generic [ref=e54]: Super Admin
            - generic [ref=e55]: Platform Console
          - textbox "Search navigation..." [ref=e61]
        - generic [ref=e62]:
          - link "Global Dashboard" [ref=e63] [cursor=pointer]:
            - /url: /dashboard
          - link "Tenant Management" [ref=e70] [cursor=pointer]:
            - /url: /tenant
          - button "Users & Roles" [ref=e77] [cursor=pointer]
          - link "Subscription & Billing" [ref=e87] [cursor=pointer]:
            - /url: /subscription_billing
          - link "Notification Templates" [ref=e93] [cursor=pointer]:
            - /url: /notification_templates
          - link "Analytics & Reports" [ref=e98] [cursor=pointer]:
            - /url: /analytics_reports
          - link "Support & Feedback" [ref=e102] [cursor=pointer]:
            - /url: /support_feedback
        - generic [ref=e108]:
          - generic [ref=e109]: Services Online
          - generic [ref=e112]: 13/13
      - generic [ref=e115]:
        - generic [ref=e116]:
          - generic [ref=e117]:
            - heading "Notification & Document Templates" [level=1] [ref=e118]
            - paragraph [ref=e122]: Configure system-wide message templates and dynamic token injections for automated communications
          - button "New Template" [ref=e123] [cursor=pointer]
        - generic [ref=e125]:
          - button "Email Templates" [ref=e126] [cursor=pointer]
          - button "SMS Templates" [ref=e130] [cursor=pointer]
        - textbox "Search templates..." [ref=e138]
        - generic [ref=e139]:
          - generic [ref=e140]:
            - generic [ref=e141]:
              - generic [ref=e142]:
                - generic [ref=e143]: Onboarding
                - generic [ref=e144]:
                  - button "Active" [ref=e145]
                  - button [ref=e149]
                  - button [ref=e152]
              - heading "Welcome & Credentials Dispatch" [level=3] [ref=e156]
              - paragraph [ref=e157]: "Subject: Welcome to {{company_name}} - Your HRMS Portal Credentials"
              - generic [ref=e158]: "Hello {{employee_name}}, Your account has been created for {{company_name}} HRMS portal. Login URL: {{login_url}} Temporary Password: {{temporary_password}} Please change your password on initial sign in."
              - generic [ref=e159]:
                - generic [ref=e160]: "{{employee_name}}"
                - generic [ref=e161]: "{{company_name}}"
                - generic [ref=e162]: "{{login_url}}"
                - generic [ref=e163]: "{{temporary_password}}"
            - generic [ref=e164]:
              - generic [ref=e165]: "Channel: EMAIL"
              - generic [ref=e166]: 12/29/2026
          - generic [ref=e167]:
            - generic [ref=e168]:
              - generic [ref=e169]:
                - generic [ref=e170]: Authentication
                - generic [ref=e171]:
                  - button "Active" [ref=e172]
                  - button [ref=e176]
                  - button [ref=e179]
              - heading "Security OTP Verification" [level=3] [ref=e183]
              - paragraph [ref=e184]: "Subject: Your HRMS Platform Verification OTP: {{otp_code}}"
              - generic [ref=e185]: "Hello {{employee_name}}, Your verification OTP is {{otp_code}}. This code is valid for 10 minutes. Do not share this code with anyone."
              - generic [ref=e186]:
                - generic [ref=e187]: "{{employee_name}}"
                - generic [ref=e188]: "{{otp_code}}"
            - generic [ref=e189]:
              - generic [ref=e190]: "Channel: EMAIL"
              - generic [ref=e191]: 12/29/2026
          - generic [ref=e192]:
            - generic [ref=e193]:
              - generic [ref=e194]:
                - generic [ref=e195]: Payroll
                - generic [ref=e196]:
                  - button "Active" [ref=e197]
                  - button [ref=e201]
                  - button [ref=e204]
              - heading "Payslip Generation Notification" [level=3] [ref=e208]
              - paragraph [ref=e209]: "Subject: Your Payslip for {{month}} {{year}} is Ready"
              - generic [ref=e210]: "Hello {{employee_name}}, Your payslip for {{month}} {{year}} is now available for download. View payslip: {{payslip_url}}"
              - generic [ref=e211]:
                - generic [ref=e212]: "{{employee_name}}"
                - generic [ref=e213]: "{{month}}"
                - generic [ref=e214]: "{{year}}"
                - generic [ref=e215]: "{{payslip_url}}"
            - generic [ref=e216]:
              - generic [ref=e217]: "Channel: EMAIL"
              - generic [ref=e218]: 12/29/2026
        - generic [ref=e220]:
          - generic [ref=e221]:
            - heading "Create Notification Template" [level=3] [ref=e222]
            - button [ref=e223]
          - generic [ref=e227]:
            - generic [ref=e228]:
              - generic [ref=e229]: Template Name
              - textbox "e.g. Employee Welcome Letter" [active] [ref=e230]
            - generic [ref=e231]:
              - generic [ref=e232]: Category
              - textbox "e.g. Onboarding, Security, Payroll" [ref=e233]: Test Category
            - generic [ref=e234]:
              - generic [ref=e235]: Email Subject
              - 'textbox "e.g. Welcome to {{company_name}}" [ref=e236]'
            - generic [ref=e237]:
              - generic [ref=e238]: Message Content
              - textbox "Type message content with dynamic variable placeholders..." [ref=e239]
            - generic [ref=e240]:
              - generic [ref=e241]: Dynamic Variables (Comma-separated)
              - 'textbox "{{employee_name}}, {{company_name}}, {{otp_code}}" [ref=e242]'
            - generic [ref=e243]:
              - button "Cancel" [ref=e244]
              - button "Save Template" [ref=e245] [cursor=pointer]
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
  93  |     const validationmessage = await notificationpage.notificationname.evaluate((el) => el.validationMessage);
  94  |         console.log("Validation Message:", validationmessage);
> 95  |         expect(validationmessage).toBe("Please fill out this field.");
      |                                   ^ Error: expect(received).toBe(expected) // Object.is equality
  96  |   }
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
  119 | Then('user selects the next step button and validates the notification updated success message {string}', async ({}, status) => {
  120 |     await notificationpage.clickcreatenotificationbutton();
  121 |     if (status === "failure") {
  122 |       const validationmessage = await notificationpage.notificationname.evaluate((el) => el.validationMessage);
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
  142 | When(' user selects the next step button and validates the notification updated success message', async ({}, status) => {
  143 | await notificationpage.clickcreatenotificationbutton();
  144 | if (status === "failure") {
  145 |   const validationmessage = await notificationpage.notificationname.evaluate((el) => el.validationMessage);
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