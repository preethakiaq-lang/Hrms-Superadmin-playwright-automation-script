# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Useroles.feature.spec.js >> HRMS super Admin panel userandroles management >> Verify user and roles management page content >> Example #2
- Location: .features-gen\features\Useroles.feature.spec.js:24:9

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Please fill out this field."
Received: "Please include an '@' in the email address. 'adcfbgg' is missing an '@'."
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
          - generic [ref=e76]:
            - button "Users & Roles" [ref=e77] [cursor=pointer]
            - generic [ref=e87]:
              - link "User Directory" [ref=e88] [cursor=pointer]:
                - /url: /users/user-directory
              - link "Role Management" [ref=e95] [cursor=pointer]:
                - /url: /users/role
              - link "Permission Registry" [ref=e99] [cursor=pointer]:
                - /url: /users/permissions
          - link "Subscription & Billing" [ref=e105] [cursor=pointer]:
            - /url: /subscription_billing
          - link "Notification Templates" [ref=e111] [cursor=pointer]:
            - /url: /notification_templates
          - link "Analytics & Reports" [ref=e116] [cursor=pointer]:
            - /url: /analytics_reports
          - link "Support & Feedback" [ref=e120] [cursor=pointer]:
            - /url: /support_feedback
        - generic [ref=e126]:
          - generic [ref=e127]: Services Online
          - generic [ref=e130]: 13/13
      - generic [ref=e132]:
        - generic [ref=e133]:
          - generic [ref=e134]:
            - heading "Platform Users & RBAC Governance" [level=1] [ref=e135]
            - paragraph [ref=e141]: Administer global Super Admins, platform roles, and granular security permissions
          - generic [ref=e142]:
            - button "Refresh" [ref=e143] [cursor=pointer]
            - button "Add Platform User" [ref=e149] [cursor=pointer]
        - generic [ref=e151]:
          - generic [ref=e153]:
            - text: Total Platform Users
            - generic [ref=e154]: "0"
          - generic [ref=e162]:
            - text: Configured Roles
            - generic [ref=e163]: "5"
          - generic [ref=e168]:
            - text: System Permissions
            - generic [ref=e169]: "32"
        - generic [ref=e175]:
          - button "User Directory (0)" [ref=e176] [cursor=pointer]
          - button "Role Management (5)" [ref=e177] [cursor=pointer]
          - button "Permission Registry (32)" [ref=e178] [cursor=pointer]
        - generic [ref=e179]:
          - generic [ref=e180]:
            - textbox "Search email or phone..." [ref=e185]
            - combobox [ref=e187]:
              - option "All Statuses" [selected]
              - option "Active"
              - option "Inactive"
          - generic [ref=e188]:
            - heading "No Platform Users Found" [level=3] [ref=e193]
            - paragraph [ref=e194]: There are currently no platform users matching the query.
            - button "Add Platform User" [ref=e195] [cursor=pointer]
        - generic [ref=e198]:
          - generic [ref=e199]:
            - heading "Add Platform User" [level=3] [ref=e200]
            - button [ref=e201]
          - generic [ref=e205]:
            - generic [ref=e206]:
              - generic [ref=e207]: Email Address
              - textbox "admin@platform.io" [active] [ref=e208]: adcfbgg
            - generic [ref=e209]:
              - generic [ref=e210]: Initial Password
              - textbox "••••••••" [ref=e211]
            - generic [ref=e212]:
              - generic [ref=e213]: Phone (Optional)
              - textbox "+1 (555) 000-0000" [ref=e214]
            - generic [ref=e215]:
              - generic [ref=e216]: Assigned Role
              - combobox [ref=e217]:
                - option "Default Admin" [selected]
                - option "SUPER_ADMIN"
                - option "TENANT_OWNER"
                - option "PLATFORM_ADMIN"
                - option "PLATFORM_SUPPORT"
                - option "BILLING_ADMIN"
            - generic [ref=e218]:
              - button "Cancel" [ref=e219]
              - button "Create User" [ref=e220] [cursor=pointer]
```

# Test source

```ts
  1   | import { createBdd } from "playwright-bdd";
  2   | import { expect } from "allure-playwright";
  3   | import { userrolepage } from "../pages/userrolepage.js";
  4   | const { Given, When, Then, Before } = createBdd();
  5   | 
  6   | /** @type {userrolepage} */
  7   | let Userrolepage;
  8   | 
  9   | Before(async ({ page }) => {
  10  |  Userrolepage = new userrolepage(page);
  11  | });
  12  |  
  13  | Given('user navigates to user and roles management page', async ({}) => {
  14  |   await Userrolepage.clickuserrolebutton();
  15  | });
  16  | 
  17  | When('user selects the user directories from navigation menu', async ({}) => {
  18  |   await Userrolepage.clickuserdirectorybutton();
  19  | });
  20  | 
  21  | Then('user validates the user and roles management page content', async ({}) => {
  22  |     await expect(Userrolepage.userroleheader).toBeVisible();
  23  |    const userheader = await Userrolepage.userroleheader.textContent();
  24  |    console.log("UserRole header:", userheader);
  25  | });
  26  | 
  27  | When('user validates the summary cards details in user management page menu', async ({}) => {
  28  |   await expect(Userrolepage.summarycards).toBeVisible();
  29  |   const summarycards = await Userrolepage.summarycards.textContent();
  30  |   console.log("Summary Cards:", summarycards);
  31  | });
  32  | 
  33  | When('user selects the add to platformuser button', async ({}) => {
  34  |     await  Userrolepage.clickadduserbutton();
  35  | });
  36  | 
  37  | When('user enters the emailAddress in the emailfield {string}', async ({}, EmailAddress) => {
  38  |   await Userrolepage.enteremailaddress(EmailAddress);
  39  | });
  40  | 
  41  | When('user enters the initialpassword in the field  {string}', async ({}, initialpassword) => {
  42  |   await Userrolepage.enterinitialpassword(initialpassword);
  43  | });
  44  | 
  45  | When('user  enters the phonenumber in the field  {string}', async ({}, phonenumber) => {  // Step: When user  enters the phonenumber in the field  ""
  46  |   await Userrolepage.enterphonenumber(phonenumber);
  47  | });
  48  | 
  49  | When('selects the roles from the dropdown and selects the role {string}', async ({}, roles) => {
  50  |   
  51  |   await Userrolepage.selectassignedrole(roles);
  52  | });
  53  | 
  54  | Then('user validates with platform  created  with status  {string}', async ({}, status) => {
  55  |  
  56  |  await Userrolepage.verifycreateuserbutton();
> 57  | 
      |                                                      ^ Error: expect(received).toBe(expected) // Object.is equality
  58  |  if(status=="failure"){
  59  |   const validationmessage = await Userrolepage.Emailaddressfield.evaluate((el) => el.validationMessage);
  60  |   console.log("Validation Message:", validationmessage);
  61  |   expect(validationmessage).toBe("Please fill out this field.");
  62  |  }
  63  |  else{
  64  |     await expect(Userrolepage.successmessage).toBeVisible();
  65  |     const successmessage = await Userrolepage.successmessage.textContent();
  66  |     console.log("Success Message:", successmessage);
  67  | 
  68  |  }
  69  |  When('user selects the rolemanagement tab menu', async ({}) => {
  70  |     await Userrolepage.clickrolemanagementbutton();
  71  | });
  72  | 
  73  | When('user clicks create new role button', async ({}) => {
  74  |   await Userrolepage.clickcreateuserrolebutton();
  75  |   await expect(Userrolepage.createroleheheader).toBeVisible();
  76  |   const createroleheheader = await Userrolepage.createroleheheader.textContent();
  77  |   console.log("Create Role Header:", createroleheheader);
  78  | });
  79  | 
  80  | Then('user enters the rolename {string}', async ({}, rolename) => {
  81  |     await Userrolepage.enterrolename(rolename);
  82  | });
  83  | 
  84  | When('user enters the description {string}', async ({}, roledescription) => {
  85  |     await Userrolepage.enterroledescription(roledescription);
  86  | });
  87  | 
  88  | When('user clicks the permissionmanagement tab menu', async ({}) => {
  89  |   await Userrolepage.clickpermissionmanagementbutton();
  90  | });
  91  | 
  92  | Then('user validates the permissionmanagement page content', async ({}) => {
  93  |   await expect(Userrolepage.permissionpagecontent).toBeVisible();
  94  |   const permissionpagecontent = await Userrolepage.permissionpagecontent.textContent();
  95  |   console.log("Permission Management Page Content:", permissionpagecontent);
  96  | });
  97  | Then('user validates with platform  created    {string}', async ({}, arg) => {
  98  |   if(status=="failure"){
  99  |     await expect(Userrolepage.errormessage).toBeVisible();
  100 |     const errormessage = await Userrolepage.errormessage.textContent();
  101 |     console.log("Error Message:", errormessage);
  102 |  }
  103 |  else{
  104 |     await expect(Userrolepage.successmessage).toBeVisible();
  105 |     const successmessage = await Userrolepage.successmessage.textContent();
  106 |     console.log("Success Message:", successmessage);
  107 | 
  108 |  }
  109 | });
  110 | 
  111 | //
  112 | Then('user validates the subscription created with status {string}', async ({}, arg) => {
  113 |   // Step: Then user validates the subscription created with status "failure"
  114 |   // From: features\Subscription.feature:17:5
  115 | });
  116 | 
  117 | When('user selects the rolemanagement tab menu', async ({}) => {
  118 |   // Step: When user selects the rolemanagement tab menu
  119 |   // From: features\Useroles.feature:44:5
  120 | });
  121 | 
  122 | When('user clicks create new role button', async ({}) => {
  123 |   // Step: When user clicks create new role button
  124 |   // From: features\Useroles.feature:45:5
  125 | });
  126 | 
  127 | Then('user enters the rolename {string}', async ({}, arg) => {
  128 |   // Step: Then user enters the rolename ""
  129 |   // From: features\Useroles.feature:46:5
  130 | });
  131 | 
  132 | When('user enters the description {string}', async ({}, arg) => {
  133 |   // Step: When user enters the description ""
  134 |   // From: features\Useroles.feature:47:5
  135 | });
  136 | 
  137 | Then('user validates with platform  created    {string}', async ({}, arg) => {
  138 |   // Step: Then user validates with platform  created    "failure"
  139 |   // From: features\Useroles.feature:48:5
  140 | });
  141 | 
  142 | When('user clicks the permissionmanagement tab menu', async ({}) => {
  143 |   // Step: When user clicks the permissionmanagement tab menu
  144 |   // From: features\Useroles.feature:58:5
  145 | });
  146 | 
  147 | Then('user validates the permissionmanagement page content', async ({}) => {
  148 |   // Step: Then user validates the permissionmanagement page content
  149 |   // From: features\Useroles.feature:59:5
  150 | });
  151 | 
  152 | });
  153 | 
```