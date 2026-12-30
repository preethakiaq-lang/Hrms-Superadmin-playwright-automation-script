# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Useroles.feature.spec.js >> HRMS super Admin panel userandroles management >> Verify user and roles management page content >> Example #3
- Location: .features-gen\features\Useroles.feature.spec.js:35:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('//div[@class=\'Toastify__toast Toastify__toast-theme--light Toastify__toast--error\']')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('//div[@class=\'Toastify__toast Toastify__toast-theme--light Toastify__toast--error\']') with timeout 5000ms
  - waiting for locator('//div[@class=\'Toastify__toast Toastify__toast-theme--light Toastify__toast--error\']')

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
  - link "User Directory":
    - /url: /users/user-directory
  - link "Role Management":
    - /url: /users/role
  - link "Permission Registry":
    - /url: /users/permissions
  - link "Subscription & Billing":
    - /url: /subscription_billing
  - link "Notification Templates":
    - /url: /notification_templates
  - link "Analytics & Reports":
    - /url: /analytics_reports
  - link "Support & Feedback":
    - /url: /support_feedback
  - text: Services Online 13/13
- heading "Platform Users & RBAC Governance" [level=1]
- paragraph: Administer global Super Admins, platform roles, and granular security permissions
- button "Refresh"
- button "Add Platform User"
- text: Total Platform Users 0 Configured Roles 5 System Permissions 32
- button "User Directory (0)"
- button "Role Management (5)"
- button "Permission Registry (32)"
- textbox "Search email or phone..."
- combobox:
  - option "All Statuses" [selected]
  - option "Active"
  - option "Inactive"
- heading "No Platform Users Found" [level=3]
- paragraph: There are currently no platform users matching the query.
- button "Add Platform User"
- heading "Add Platform User" [level=3]
- button
- text: Email Address
- textbox "admin@platform.io": company@gmail.com
- text: Initial Password
- textbox "••••••••": "123456789"
- text: Phone (Optional)
- textbox "+1 (555) 000-0000": "8610966452"
- text: Assigned Role
- combobox:
  - option "Default Admin" [selected]
  - option "SUPER_ADMIN"
  - option "TENANT_OWNER"
  - option "PLATFORM_ADMIN"
  - option "PLATFORM_SUPPORT"
  - option "BILLING_ADMIN"
- button "Cancel"
- button "Create User"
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
  57  | 
  58  |  if(status=="failure"){
> 59  |     await expect(Userrolepage.errormessage).toBeVisible();
      |                                                                      ^ Error: expect(locator).toBeVisible() failed
  60  |     const errormessage = await Userrolepage.errormessage.textContent();
  61  |     console.log("Error Message:", errormessage);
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
  111 | 
  112 | 
  113 | });
  114 | 
```