# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Useroles.feature.spec.js >> HRMS super Admin panel userandroles management >> Verify role management and permission directories >> Example #1
- Location: .features-gen\features\Useroles.feature.spec.js:50:9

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
            - generic [ref=e163]: "5"
          - generic [ref=e168]:
            - text: System Permissions
            - generic [ref=e169]: "32"
        - generic [ref=e175]:
          - button "User Directory (0)" [ref=e176] [cursor=pointer]
          - button "Role Management (5)" [ref=e177] [cursor=pointer]
          - button "Permission Registry (32)" [ref=e178] [cursor=pointer]
        - generic [ref=e180]:
          - generic [ref=e181]:
            - generic [ref=e182]:
              - generic [ref=e183]:
                - generic [ref=e184]: SUPER_ADMIN
                - button "Delete Role" [ref=e185]
              - paragraph [ref=e189]: Full platform root administrator with unrestricted access
              - generic [ref=e190]: 32 Permissions Attached
            - generic [ref=e191]: "Created: 12/17/2026"
          - generic [ref=e192]:
            - generic [ref=e193]:
              - generic [ref=e194]:
                - generic [ref=e195]: TENANT_OWNER
                - button "Delete Role" [ref=e196]
              - paragraph [ref=e200]: Organization / Tenant owner registered on the platform
              - generic [ref=e201]: 7 Permissions Attached
            - generic [ref=e202]: "Created: 12/17/2026"
          - generic [ref=e203]:
            - generic [ref=e204]:
              - generic [ref=e205]:
                - generic [ref=e206]: PLATFORM_ADMIN
                - button "Delete Role" [ref=e207]
              - paragraph [ref=e211]: Platform operations administrator for tenant management and billing
              - generic [ref=e212]: 22 Permissions Attached
            - generic [ref=e213]: "Created: 12/17/2026"
          - generic [ref=e214]:
            - generic [ref=e215]:
              - generic [ref=e216]:
                - generic [ref=e217]: PLATFORM_SUPPORT
                - button "Delete Role" [ref=e218]
              - paragraph [ref=e222]: Customer support specialist with read and diagnostic access
              - generic [ref=e223]: 8 Permissions Attached
            - generic [ref=e224]: "Created: 12/17/2026"
          - generic [ref=e225]:
            - generic [ref=e226]:
              - generic [ref=e227]:
                - generic [ref=e228]: BILLING_ADMIN
                - button "Delete Role" [ref=e229]
              - paragraph [ref=e233]: Finance and billing administrator for subscription management
              - generic [ref=e234]: 13 Permissions Attached
            - generic [ref=e235]: "Created: 12/17/2026"
        - generic [ref=e237]:
          - generic [ref=e238]:
            - heading "Create Platform Role" [level=3] [ref=e239]
            - button [ref=e240]
          - generic [ref=e244]:
            - generic [ref=e245]:
              - generic [ref=e246]: Role Name
              - textbox "e.g. BILLING_ADMIN" [ref=e247]
            - generic [ref=e248]:
              - generic [ref=e249]: Description
              - textbox "Describe scope of authority" [active] [ref=e250]
            - generic [ref=e251]:
              - generic [ref=e252]: Attach Permissions (0 selected)
              - generic [ref=e253]:
                - generic [ref=e254] [cursor=pointer]:
                  - checkbox "platform_metrics.read (analytics)" [ref=e255]
                  - generic [ref=e256]: platform_metrics.read
                  - generic [ref=e257]: (analytics)
                - generic [ref=e258] [cursor=pointer]:
                  - checkbox "platform_audit.read (audit)" [ref=e259]
                  - generic [ref=e260]: platform_audit.read
                  - generic [ref=e261]: (audit)
                - generic [ref=e262] [cursor=pointer]:
                  - checkbox "feature.create (feature_management)" [ref=e263]
                  - generic [ref=e264]: feature.create
                  - generic [ref=e265]: (feature_management)
                - generic [ref=e266] [cursor=pointer]:
                  - checkbox "feature.delete (feature_management)" [ref=e267]
                  - generic [ref=e268]: feature.delete
                  - generic [ref=e269]: (feature_management)
                - generic [ref=e270] [cursor=pointer]:
                  - checkbox "feature.read (feature_management)" [ref=e271]
                  - generic [ref=e272]: feature.read
                  - generic [ref=e273]: (feature_management)
                - generic [ref=e274] [cursor=pointer]:
                  - checkbox "feature.update (feature_management)" [ref=e275]
                  - generic [ref=e276]: feature.update
                  - generic [ref=e277]: (feature_management)
                - generic [ref=e278] [cursor=pointer]:
                  - checkbox "plan.create (plan_management)" [ref=e279]
                  - generic [ref=e280]: plan.create
                  - generic [ref=e281]: (plan_management)
                - generic [ref=e282] [cursor=pointer]:
                  - checkbox "plan.delete (plan_management)" [ref=e283]
                  - generic [ref=e284]: plan.delete
                  - generic [ref=e285]: (plan_management)
                - generic [ref=e286] [cursor=pointer]:
                  - checkbox "plan.read (plan_management)" [ref=e287]
                  - generic [ref=e288]: plan.read
                  - generic [ref=e289]: (plan_management)
                - generic [ref=e290] [cursor=pointer]:
                  - checkbox "plan.update (plan_management)" [ref=e291]
                  - generic [ref=e292]: plan.update
                  - generic [ref=e293]: (plan_management)
                - generic [ref=e294] [cursor=pointer]:
                  - checkbox "plan_version.attach_feature (plan_management)" [ref=e295]
                  - generic [ref=e296]: plan_version.attach_feature
                  - generic [ref=e297]: (plan_management)
                - generic [ref=e298] [cursor=pointer]:
                  - checkbox "plan_version.create (plan_management)" [ref=e299]
                  - generic [ref=e300]: plan_version.create
                  - generic [ref=e301]: (plan_management)
                - generic [ref=e302] [cursor=pointer]:
                  - checkbox "platform_permission.read (platform_rbac)" [ref=e303]
                  - generic [ref=e304]: platform_permission.read
                  - generic [ref=e305]: (platform_rbac)
                - generic [ref=e306] [cursor=pointer]:
                  - checkbox "platform_role.assign (platform_rbac)" [ref=e307]
                  - generic [ref=e308]: platform_role.assign
                  - generic [ref=e309]: (platform_rbac)
                - generic [ref=e310] [cursor=pointer]:
                  - checkbox "platform_role.create (platform_rbac)" [ref=e311]
                  - generic [ref=e312]: platform_role.create
                  - generic [ref=e313]: (platform_rbac)
                - generic [ref=e314] [cursor=pointer]:
                  - checkbox "platform_role.delete (platform_rbac)" [ref=e315]
                  - generic [ref=e316]: platform_role.delete
                  - generic [ref=e317]: (platform_rbac)
                - generic [ref=e318] [cursor=pointer]:
                  - checkbox "platform_role.read (platform_rbac)" [ref=e319]
                  - generic [ref=e320]: platform_role.read
                  - generic [ref=e321]: (platform_rbac)
                - generic [ref=e322] [cursor=pointer]:
                  - checkbox "platform_role.update (platform_rbac)" [ref=e323]
                  - generic [ref=e324]: platform_role.update
                  - generic [ref=e325]: (platform_rbac)
                - generic [ref=e326] [cursor=pointer]:
                  - checkbox "platform_user.create (platform_user_management)" [ref=e327]
                  - generic [ref=e328]: platform_user.create
                  - generic [ref=e329]: (platform_user_management)
                - generic [ref=e330] [cursor=pointer]:
                  - checkbox "platform_user.delete (platform_user_management)" [ref=e331]
                  - generic [ref=e332]: platform_user.delete
                  - generic [ref=e333]: (platform_user_management)
                - generic [ref=e334] [cursor=pointer]:
                  - checkbox "platform_user.read (platform_user_management)" [ref=e335]
                  - generic [ref=e336]: platform_user.read
                  - generic [ref=e337]: (platform_user_management)
                - generic [ref=e338] [cursor=pointer]:
                  - checkbox "platform_user.update (platform_user_management)" [ref=e339]
                  - generic [ref=e340]: platform_user.update
                  - generic [ref=e341]: (platform_user_management)
                - generic [ref=e342] [cursor=pointer]:
                  - checkbox "subscription.cancel (subscription_management)" [ref=e343]
                  - generic [ref=e344]: subscription.cancel
                  - generic [ref=e345]: (subscription_management)
                - generic [ref=e346] [cursor=pointer]:
                  - checkbox "subscription.create (subscription_management)" [ref=e347]
                  - generic [ref=e348]: subscription.create
                  - generic [ref=e349]: (subscription_management)
                - generic [ref=e350] [cursor=pointer]:
                  - checkbox "subscription.read (subscription_management)" [ref=e351]
                  - generic [ref=e352]: subscription.read
                  - generic [ref=e353]: (subscription_management)
                - generic [ref=e354] [cursor=pointer]:
                  - checkbox "subscription.update (subscription_management)" [ref=e355]
                  - generic [ref=e356]: subscription.update
                  - generic [ref=e357]: (subscription_management)
                - generic [ref=e358] [cursor=pointer]:
                  - checkbox "subscription.usage (subscription_management)" [ref=e359]
                  - generic [ref=e360]: subscription.usage
                  - generic [ref=e361]: (subscription_management)
                - generic [ref=e362] [cursor=pointer]:
                  - checkbox "tenant.create (tenant_management)" [ref=e363]
                  - generic [ref=e364]: tenant.create
                  - generic [ref=e365]: (tenant_management)
                - generic [ref=e366] [cursor=pointer]:
                  - checkbox "tenant.delete (tenant_management)" [ref=e367]
                  - generic [ref=e368]: tenant.delete
                  - generic [ref=e369]: (tenant_management)
                - generic [ref=e370] [cursor=pointer]:
                  - checkbox "tenant.provision (tenant_management)" [ref=e371]
                  - generic [ref=e372]: tenant.provision
                  - generic [ref=e373]: (tenant_management)
                - generic [ref=e374] [cursor=pointer]:
                  - checkbox "tenant.read (tenant_management)" [ref=e375]
                  - generic [ref=e376]: tenant.read
                  - generic [ref=e377]: (tenant_management)
                - generic [ref=e378] [cursor=pointer]:
                  - checkbox "tenant.update (tenant_management)" [ref=e379]
                  - generic [ref=e380]: tenant.update
                  - generic [ref=e381]: (tenant_management)
            - generic [ref=e382]:
              - button "Cancel" [ref=e383]
              - button "Save Role" [ref=e384] [cursor=pointer]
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
  89  |     await Userrolepage.enterroledescription(roledescription);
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