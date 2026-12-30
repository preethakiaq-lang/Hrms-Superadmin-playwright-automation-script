# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Useroles.feature.spec.js >> HRMS super Admin panel userandroles management >> Verify role management and permission directories >> Example #1
- Location: .features-gen\features\Useroles.feature.spec.js:50:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('alert').filter({ hasText: /Request failed/ }).first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('alert').filter({ hasText: /Request failed/ }).first() with timeout 5000ms
  - waiting for getByRole('alert').filter({ hasText: /Request failed/ }).first()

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
- button "Create Platform Role"
- text: Total Platform Users 0 Configured Roles 5 System Permissions 32
- button "User Directory (0)"
- button "Role Management (5)"
- button "Permission Registry (32)"
- text: SUPER_ADMIN
- button "Delete Role"
- paragraph: Full platform root administrator with unrestricted access
- text: "32 Permissions Attached Created: 12/17/2026 TENANT_OWNER"
- button "Delete Role"
- paragraph: Organization / Tenant owner registered on the platform
- text: "7 Permissions Attached Created: 12/17/2026 PLATFORM_ADMIN"
- button "Delete Role"
- paragraph: Platform operations administrator for tenant management and billing
- text: "22 Permissions Attached Created: 12/17/2026 PLATFORM_SUPPORT"
- button "Delete Role"
- paragraph: Customer support specialist with read and diagnostic access
- text: "8 Permissions Attached Created: 12/17/2026 BILLING_ADMIN"
- button "Delete Role"
- paragraph: Finance and billing administrator for subscription management
- text: "13 Permissions Attached Created: 12/17/2026"
- heading "Create Platform Role" [level=3]
- button
- text: Role Name
- textbox "e.g. BILLING_ADMIN"
- text: Description
- textbox "Describe scope of authority"
- text: Attach Permissions (0 selected)
- checkbox "platform_metrics.read (analytics)"
- text: platform_metrics.read (analytics)
- checkbox "platform_audit.read (audit)"
- text: platform_audit.read (audit)
- checkbox "feature.create (feature_management)"
- text: feature.create (feature_management)
- checkbox "feature.delete (feature_management)"
- text: feature.delete (feature_management)
- checkbox "feature.read (feature_management)"
- text: feature.read (feature_management)
- checkbox "feature.update (feature_management)"
- text: feature.update (feature_management)
- checkbox "plan.create (plan_management)"
- text: plan.create (plan_management)
- checkbox "plan.delete (plan_management)"
- text: plan.delete (plan_management)
- checkbox "plan.read (plan_management)"
- text: plan.read (plan_management)
- checkbox "plan.update (plan_management)"
- text: plan.update (plan_management)
- checkbox "plan_version.attach_feature (plan_management)"
- text: plan_version.attach_feature (plan_management)
- checkbox "plan_version.create (plan_management)"
- text: plan_version.create (plan_management)
- checkbox "platform_permission.read (platform_rbac)"
- text: platform_permission.read (platform_rbac)
- checkbox "platform_role.assign (platform_rbac)"
- text: platform_role.assign (platform_rbac)
- checkbox "platform_role.create (platform_rbac)"
- text: platform_role.create (platform_rbac)
- checkbox "platform_role.delete (platform_rbac)"
- text: platform_role.delete (platform_rbac)
- checkbox "platform_role.read (platform_rbac)"
- text: platform_role.read (platform_rbac)
- checkbox "platform_role.update (platform_rbac)"
- text: platform_role.update (platform_rbac)
- checkbox "platform_user.create (platform_user_management)"
- text: platform_user.create (platform_user_management)
- checkbox "platform_user.delete (platform_user_management)"
- text: platform_user.delete (platform_user_management)
- checkbox "platform_user.read (platform_user_management)"
- text: platform_user.read (platform_user_management)
- checkbox "platform_user.update (platform_user_management)"
- text: platform_user.update (platform_user_management)
- checkbox "subscription.cancel (subscription_management)"
- text: subscription.cancel (subscription_management)
- checkbox "subscription.create (subscription_management)"
- text: subscription.create (subscription_management)
- checkbox "subscription.read (subscription_management)"
- text: subscription.read (subscription_management)
- checkbox "subscription.update (subscription_management)"
- text: subscription.update (subscription_management)
- checkbox "subscription.usage (subscription_management)"
- text: subscription.usage (subscription_management)
- checkbox "tenant.create (tenant_management)"
- text: tenant.create (tenant_management)
- checkbox "tenant.delete (tenant_management)"
- text: tenant.delete (tenant_management)
- checkbox "tenant.provision (tenant_management)"
- text: tenant.provision (tenant_management)
- checkbox "tenant.read (tenant_management)"
- text: tenant.read (tenant_management)
- checkbox "tenant.update (tenant_management)"
- text: tenant.update (tenant_management)
- button "Cancel"
- button "Save Role"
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
  59  |   const validationmessage = await Userrolepage.Emailaddressfield.evaluate((el) => el.validationMessage);
  60  |   console.log("Validation Message:", validationmessage);
  61  |   expect(validationmessage).toBe("Please fill out this field.");
  62  |  }
  63  |  else{
  64  |     await expect(Userrolepage.successmessage).toBeVisible();
  65  |     const successmessage = await Userrolepage.successmessage.textContent();
  66  |     console.log("Success Message:", successmessage);
  67  | 
  68  |  }});
  69  |  When('user selects the rolemanagement tab menu', async ({}) => {
  70  |     await Userrolepage.clickrolemanagementbutton();
  71  |     await expect(Userrolepage.rolemanagementpagecontent).toBeVisible();
  72  |     const rolemanagementpagecontent = await Userrolepage.rolemanagementpagecontent.textContent();
  73  |     console.log("Role Management Page Content:", rolemanagementpagecontent);
  74  |   }
  75  | );
  76  | 
  77  | When('user clicks create new role button', async ({}) => {
  78  |   await Userrolepage.clickcreateuserrolebutton();
  79  |   await expect(Userrolepage.createroleheheader).toBeVisible();
  80  |   const createroleheheader = await Userrolepage.createroleheheader.textContent();
  81  |   console.log("Create Role Header:", createroleheheader);
  82  | });
  83  | 
  84  | Then('user enters the rolename {string}', async ({}, rolename) => {
  85  |     await Userrolepage.enterrolename(rolename);
  86  | });
  87  | 
  88  | When('user enters the description {string}', async ({}, roledescription) => {
  89  |    await Userrolepage.enterroledescription(roledescription);
  90  | });
  91  | 
> 92  | When('user clicks the permissionmanagement tab menu', async ({}) => {
      |                                                                    ^ Error: expect(locator).toBeVisible() failed
  93  |   await Userrolepage.clickpermissionmanagementbutton();
  94  | });
  95  | 
  96  | Then('user validates the permissionmanagement page content', async ({}) => {
  97  |   await expect(Userrolepage.permissionpagecontent).toBeVisible();
  98  |   const permissionpagecontent = await Userrolepage.permissionpagecontent.textContent();
  99  |   console.log("Permission Management Page Content:", permissionpagecontent);
  100 | });
  101 | Then('user validates with platform  created    {string}', async ({}, status) => {
  102 |   if(status=="failure"){
  103 |     await expect(Userrolepage.errormessage).toBeVisible();
  104 |     const errormessage = await Userrolepage.errormessage.textContent();
  105 |     console.log("Error Message:", errormessage);
  106 |  }
  107 |  else{
  108 |     await expect(Userrolepage.successmessage).toBeVisible();
  109 |     const successmessage = await Userrolepage.successmessage.textContent();
  110 |     console.log("Success Message:", successmessage);
  111 | 
  112 |  }
  113 | });
  114 | 
  115 | //
  116 | 
  117 | 
  118 | 
```