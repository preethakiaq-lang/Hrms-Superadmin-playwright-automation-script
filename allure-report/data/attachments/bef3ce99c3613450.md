# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Useroles.feature.spec.js >> HRMS super Admin panel userandroles management >> Verify user and roles management page content >> Example #1
- Location: .features-gen\features\Useroles.feature.spec.js:13:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('//div[@class=\'grid grid-cols-1 sm:grid-cols-3 gap-3.5\']')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('//div[@class=\'grid grid-cols-1 sm:grid-cols-3 gap-3.5\']') with timeout 5000ms
  - waiting for locator('//div[@class=\'grid grid-cols-1 sm:grid-cols-3 gap-3.5\']')

```

```yaml
- region "Notifications Alt+T"
- navigation:
  - button "Toggle Sidebar"
  - text: HRMS Platform Super Admin
  - textbox "Search tenants, subscriptions, modules..."
  - text: Cluster Operational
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
- heading "Subscription & Plan Management" [level=1]
- paragraph: Configure subscription tiers, manage real-time billing transactions, and inspect platform telemetry
- button "Refresh" [disabled]
- button "New Subscription Plan"
- button "Subscription Tiers & Features"
- button "Billing & MRR Overview"
- button "Transactions & Invoices"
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
> 28  |   await expect(Userrolepage.summarycards).toBeVisible();
      |                                           ^ Error: expect(locator).toBeVisible() failed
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
  56  |  await userrolepage.clickcreateuserbutton();
  57  |  if(status=="failure"){
  58  |     await expect(userrolepage.errormessage).toBeVisible();
  59  |     const errormessage = await userrolepage.errormessage.textContent();
  60  |     console.log("Error Message:", errormessage);
  61  |  }
  62  |  else{
  63  |     await expect(userrolepage.successmessage).toBeVisible();
  64  |     const successmessage = await userrolepage.successmessage.textContent();
  65  |     console.log("Success Message:", successmessage);
  66  | 
  67  |  }
  68  |  When('user selects the rolemanagement tab menu', async ({}) => {
  69  |     await userrolepage.clickrolemanagementbutton();
  70  | });
  71  | 
  72  | When('user clicks create new role button', async ({}) => {
  73  |   await userrolepage.clickcreateuserrolebutton();
  74  |   await expect(userrolepage.createroleheheader).toBeVisible();
  75  |   const createroleheheader = await userrolepage.createroleheheader.textContent();
  76  |   console.log("Create Role Header:", createroleheheader);
  77  | });
  78  | 
  79  | Then('user enters the rolename {string}', async ({}, rolename) => {
  80  |     await userrolepage.enterrolename(rolename);
  81  | });
  82  | 
  83  | When('user enters the description {string}', async ({}, roledescription) => {
  84  |     await userrolepage.enterroledescription(roledescription);
  85  | });
  86  | 
  87  | When('user clicks the permissionmanagement tab menu', async ({}) => {
  88  |   await userrolepage.clickpermissionmanagementbutton();
  89  | });
  90  | 
  91  | Then('user validates the permissionmanagement page content', async ({}) => {
  92  |   await expect(userrolepage.permissionpagecontent).toBeVisible();
  93  |   const permissionpagecontent = await userrolepage.permissionpagecontent.textContent();
  94  |   console.log("Permission Management Page Content:", permissionpagecontent);
  95  | });
  96  | Then('user validates with platform  created    {string}', async ({}, arg) => {
  97  |   if(status=="failure"){
  98  |     await expect(userrolepage.errormessage).toBeVisible();
  99  |     const errormessage = await userrolepage.errormessage.textContent();
  100 |     console.log("Error Message:", errormessage);
  101 |  }
  102 |  else{
  103 |     await expect(userrolepage.successmessage).toBeVisible();
  104 |     const successmessage = await userrolepage.successmessage.textContent();
  105 |     console.log("Success Message:", successmessage);
  106 | 
  107 |  }
  108 | });
  109 | 
  110 | 
  111 | 
  112 | });
  113 | 
```