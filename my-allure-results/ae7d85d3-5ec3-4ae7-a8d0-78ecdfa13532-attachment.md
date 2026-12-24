# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Useroles.feature.spec.js >> HRMS super Admin panel userandroles management >> Verify role management and permission directories >> Example #2
- Location: .features-gen\features\Useroles.feature.spec.js:59:9

# Error details

```
ReferenceError: status is not defined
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
            - button "Create Platform Role" [ref=e149] [cursor=pointer]
        - generic [ref=e151]:
          - generic [ref=e153]:
            - text: Total Platform Users
            - generic [ref=e154]: "0"
          - generic [ref=e162]:
            - text: Configured Roles
            - generic [ref=e163]: "0"
          - generic [ref=e168]:
            - text: System Permissions
            - generic [ref=e169]: "32"
        - generic [ref=e175]:
          - button "User Directory (0)" [ref=e176] [cursor=pointer]
          - button "Role Management (0)" [ref=e177] [cursor=pointer]
          - button "Permission Registry (32)" [ref=e178] [cursor=pointer]
        - generic [ref=e180]:
          - generic [ref=e181]:
            - heading "Create Platform Role" [level=3] [ref=e182]
            - button [ref=e183]
          - generic [ref=e187]:
            - generic [ref=e188]:
              - generic [ref=e189]: Role Name
              - textbox "e.g. BILLING_ADMIN" [active] [ref=e190]: Test Role
            - generic [ref=e191]:
              - generic [ref=e192]: Description
              - textbox "Describe scope of authority" [ref=e193]
            - generic [ref=e194]:
              - generic [ref=e195]: Attach Permissions (0 selected)
              - generic [ref=e196]:
                - generic [ref=e197] [cursor=pointer]:
                  - checkbox "platform_metrics.read (analytics)" [ref=e198]
                  - generic [ref=e199]: platform_metrics.read
                  - generic [ref=e200]: (analytics)
                - generic [ref=e201] [cursor=pointer]:
                  - checkbox "platform_audit.read (audit)" [ref=e202]
                  - generic [ref=e203]: platform_audit.read
                  - generic [ref=e204]: (audit)
                - generic [ref=e205] [cursor=pointer]:
                  - checkbox "feature.create (feature_management)" [ref=e206]
                  - generic [ref=e207]: feature.create
                  - generic [ref=e208]: (feature_management)
                - generic [ref=e209] [cursor=pointer]:
                  - checkbox "feature.delete (feature_management)" [ref=e210]
                  - generic [ref=e211]: feature.delete
                  - generic [ref=e212]: (feature_management)
                - generic [ref=e213] [cursor=pointer]:
                  - checkbox "feature.read (feature_management)" [ref=e214]
                  - generic [ref=e215]: feature.read
                  - generic [ref=e216]: (feature_management)
                - generic [ref=e217] [cursor=pointer]:
                  - checkbox "feature.update (feature_management)" [ref=e218]
                  - generic [ref=e219]: feature.update
                  - generic [ref=e220]: (feature_management)
                - generic [ref=e221] [cursor=pointer]:
                  - checkbox "plan.create (plan_management)" [ref=e222]
                  - generic [ref=e223]: plan.create
                  - generic [ref=e224]: (plan_management)
                - generic [ref=e225] [cursor=pointer]:
                  - checkbox "plan.delete (plan_management)" [ref=e226]
                  - generic [ref=e227]: plan.delete
                  - generic [ref=e228]: (plan_management)
                - generic [ref=e229] [cursor=pointer]:
                  - checkbox "plan.read (plan_management)" [ref=e230]
                  - generic [ref=e231]: plan.read
                  - generic [ref=e232]: (plan_management)
                - generic [ref=e233] [cursor=pointer]:
                  - checkbox "plan.update (plan_management)" [ref=e234]
                  - generic [ref=e235]: plan.update
                  - generic [ref=e236]: (plan_management)
                - generic [ref=e237] [cursor=pointer]:
                  - checkbox "plan_version.attach_feature (plan_management)" [ref=e238]
                  - generic [ref=e239]: plan_version.attach_feature
                  - generic [ref=e240]: (plan_management)
                - generic [ref=e241] [cursor=pointer]:
                  - checkbox "plan_version.create (plan_management)" [ref=e242]
                  - generic [ref=e243]: plan_version.create
                  - generic [ref=e244]: (plan_management)
                - generic [ref=e245] [cursor=pointer]:
                  - checkbox "platform_permission.read (platform_rbac)" [ref=e246]
                  - generic [ref=e247]: platform_permission.read
                  - generic [ref=e248]: (platform_rbac)
                - generic [ref=e249] [cursor=pointer]:
                  - checkbox "platform_role.assign (platform_rbac)" [ref=e250]
                  - generic [ref=e251]: platform_role.assign
                  - generic [ref=e252]: (platform_rbac)
                - generic [ref=e253] [cursor=pointer]:
                  - checkbox "platform_role.create (platform_rbac)" [ref=e254]
                  - generic [ref=e255]: platform_role.create
                  - generic [ref=e256]: (platform_rbac)
                - generic [ref=e257] [cursor=pointer]:
                  - checkbox "platform_role.delete (platform_rbac)" [ref=e258]
                  - generic [ref=e259]: platform_role.delete
                  - generic [ref=e260]: (platform_rbac)
                - generic [ref=e261] [cursor=pointer]:
                  - checkbox "platform_role.read (platform_rbac)" [ref=e262]
                  - generic [ref=e263]: platform_role.read
                  - generic [ref=e264]: (platform_rbac)
                - generic [ref=e265] [cursor=pointer]:
                  - checkbox "platform_role.update (platform_rbac)" [ref=e266]
                  - generic [ref=e267]: platform_role.update
                  - generic [ref=e268]: (platform_rbac)
                - generic [ref=e269] [cursor=pointer]:
                  - checkbox "platform_user.create (platform_user_management)" [ref=e270]
                  - generic [ref=e271]: platform_user.create
                  - generic [ref=e272]: (platform_user_management)
                - generic [ref=e273] [cursor=pointer]:
                  - checkbox "platform_user.delete (platform_user_management)" [ref=e274]
                  - generic [ref=e275]: platform_user.delete
                  - generic [ref=e276]: (platform_user_management)
                - generic [ref=e277] [cursor=pointer]:
                  - checkbox "platform_user.read (platform_user_management)" [ref=e278]
                  - generic [ref=e279]: platform_user.read
                  - generic [ref=e280]: (platform_user_management)
                - generic [ref=e281] [cursor=pointer]:
                  - checkbox "platform_user.update (platform_user_management)" [ref=e282]
                  - generic [ref=e283]: platform_user.update
                  - generic [ref=e284]: (platform_user_management)
                - generic [ref=e285] [cursor=pointer]:
                  - checkbox "subscription.cancel (subscription_management)" [ref=e286]
                  - generic [ref=e287]: subscription.cancel
                  - generic [ref=e288]: (subscription_management)
                - generic [ref=e289] [cursor=pointer]:
                  - checkbox "subscription.create (subscription_management)" [ref=e290]
                  - generic [ref=e291]: subscription.create
                  - generic [ref=e292]: (subscription_management)
                - generic [ref=e293] [cursor=pointer]:
                  - checkbox "subscription.read (subscription_management)" [ref=e294]
                  - generic [ref=e295]: subscription.read
                  - generic [ref=e296]: (subscription_management)
                - generic [ref=e297] [cursor=pointer]:
                  - checkbox "subscription.update (subscription_management)" [ref=e298]
                  - generic [ref=e299]: subscription.update
                  - generic [ref=e300]: (subscription_management)
                - generic [ref=e301] [cursor=pointer]:
                  - checkbox "subscription.usage (subscription_management)" [ref=e302]
                  - generic [ref=e303]: subscription.usage
                  - generic [ref=e304]: (subscription_management)
                - generic [ref=e305] [cursor=pointer]:
                  - checkbox "tenant.create (tenant_management)" [ref=e306]
                  - generic [ref=e307]: tenant.create
                  - generic [ref=e308]: (tenant_management)
                - generic [ref=e309] [cursor=pointer]:
                  - checkbox "tenant.delete (tenant_management)" [ref=e310]
                  - generic [ref=e311]: tenant.delete
                  - generic [ref=e312]: (tenant_management)
                - generic [ref=e313] [cursor=pointer]:
                  - checkbox "tenant.provision (tenant_management)" [ref=e314]
                  - generic [ref=e315]: tenant.provision
                  - generic [ref=e316]: (tenant_management)
                - generic [ref=e317] [cursor=pointer]:
                  - checkbox "tenant.read (tenant_management)" [ref=e318]
                  - generic [ref=e319]: tenant.read
                  - generic [ref=e320]: (tenant_management)
                - generic [ref=e321] [cursor=pointer]:
                  - checkbox "tenant.update (tenant_management)" [ref=e322]
                  - generic [ref=e323]: tenant.update
                  - generic [ref=e324]: (tenant_management)
            - generic [ref=e325]:
              - button "Cancel" [ref=e326]
              - button "Save Role" [ref=e327] [cursor=pointer]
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
  89  |    // await Userrolepage.enterroledescription(roledescription);
  90  | });
> 91  | 
      |   ^ ReferenceError: status is not defined
  92  | When('user clicks the permissionmanagement tab menu', async ({}) => {
  93  |   await Userrolepage.clickpermissionmanagementbutton();
  94  | });
  95  | 
  96  | Then('user validates the permissionmanagement page content', async ({}) => {
  97  |   await expect(Userrolepage.permissionpagecontent).toBeVisible();
  98  |   const permissionpagecontent = await Userrolepage.permissionpagecontent.textContent();
  99  |   console.log("Permission Management Page Content:", permissionpagecontent);
  100 | });
  101 | Then('user validates with platform  created    {string}', async ({}, arg) => {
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