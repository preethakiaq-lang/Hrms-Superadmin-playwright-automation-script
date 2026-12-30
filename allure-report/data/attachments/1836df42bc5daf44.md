# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Notification.feature.spec.js >> HRMS super Admin panel Notification module >> verify notification template cfreation >> Example #2
- Location: .features-gen\features\Notification.feature.spec.js:49:9

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//input[@placeholder=\'Search notification templates\']')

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
          - link "Global Dashboard" [ref=e52] [cursor=pointer]:
            - /url: /dashboard
          - link "Tenant Management" [ref=e59] [cursor=pointer]:
            - /url: /tenant
          - button "Users & Roles" [ref=e66] [cursor=pointer]
          - link "Subscription & Billing" [ref=e76] [cursor=pointer]:
            - /url: /subscription_billing
          - link "Notification Templates" [active] [ref=e82] [cursor=pointer]:
            - /url: /notification_templates
          - link "Analytics & Reports" [ref=e87] [cursor=pointer]:
            - /url: /analytics_reports
          - link "Support & Feedback" [ref=e91] [cursor=pointer]:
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
```

# Test source

```ts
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
  95  |         expect(validationmessage).toBe("Please fill out this field.");
  96  |   }
  97  |   else {
  98  |     const successMessage = await notificationpage.successmessage.textContent();
  99  |     console.log("Notification Creation Success Message:", successMessage);
  100 |     expect(successMessage).toContain("Template created successfully");
  101 |   }
  102 | });
  103 | 
  104 | Then('user validates created notification template reflected in the list', async ({}) => {
> 105 |  await notificationpage.searchnotification.fill("Employee Welcome Letter");
      |                                            ^ Error: locator.fill: Test timeout of 30000ms exceeded.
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