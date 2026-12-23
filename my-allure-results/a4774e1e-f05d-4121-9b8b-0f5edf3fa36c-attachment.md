# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Tenantmanagement.feature.spec.js >> HRMS super Admin panel Tenant management >> Verify Tenant management  list details
- Location: .features-gen\features\Tenantmanagement.feature.spec.js:114:7

# Error details

```
TypeError: tenantmanagementpage.editiconbutton is not a function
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
          - link "Tenant Management" [active] [ref=e70] [cursor=pointer]:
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
      - generic [ref=e114]:
        - generic [ref=e115]:
          - generic [ref=e116]:
            - heading "Tenant & Organization Management" [level=1] [ref=e117]
            - paragraph [ref=e118]: Manage multi-tenant isolation strategies, database provisioning, and enterprise plans
          - button "Add New Tenant" [ref=e119] [cursor=pointer]
        - generic [ref=e122]:
          - generic [ref=e124]:
            - paragraph [ref=e125]: Total Tenants
            - heading "—" [level=3] [ref=e126]
            - paragraph [ref=e127]: Registered Organizations
          - generic [ref=e134]:
            - paragraph [ref=e135]: Active Tenants
            - heading "—" [level=3] [ref=e136]
            - paragraph [ref=e137]: Operational Instances
          - generic [ref=e143]:
            - paragraph [ref=e144]: Dedicated DBs
            - heading "—" [level=3] [ref=e145]
            - paragraph [ref=e146]: Separate Tenant Databases
          - generic [ref=e152]:
            - paragraph [ref=e153]: Total Licenses
            - heading "—" [level=3] [ref=e154]
            - paragraph [ref=e155]: Allocated User Seats
        - generic [ref=e162]:
          - textbox "Search tenant name, code, domain, email..." [ref=e167]
          - generic [ref=e168]:
            - combobox [ref=e169] [cursor=pointer]:
              - option "All Statuses" [selected]
              - option "Active"
              - option "Suspended / Inactive"
            - combobox [ref=e170] [cursor=pointer]:
              - option "All DB Strategies" [selected]
              - option "Shared Database"
              - option "Dedicated Database"
        - generic [ref=e178]:
          - generic [ref=e179]:
            - text: Showing
            - strong [ref=e180]: "0"
            - text: of
            - strong [ref=e181]: "0"
            - text: tenants
          - generic [ref=e182]:
            - button [disabled] [ref=e183] [cursor=pointer]
            - generic [ref=e186]: Page 1 of 1
            - button [disabled] [ref=e187] [cursor=pointer]
```

# Test source

```ts
  122 | 
  123 | When('user enters the officialphone {string}', async ({}, officialphone) => {
  124 |   await tenantmanagementpage.enterOfficialphone(officialphone)
  125 | });
  126 | 
  127 | Then('user selecyts the currencytype {string}', async ({}, currencytype) => {
  128 |  await tenantmanagementpage.selectCurrencytype(currencytype)
  129 | });
  130 | 
  131 | Then('user selects the timezone {string}', async ({}, timezone) => {
  132 |   await tenantmanagementpage.selectTimezone(timezone)
  133 | });
  134 | 
  135 | When('user selects the next step button and validates the second step content {string}', async ({}, arg) => {
  136 |     await tenantmanagementpage.clickNextstepbutton()
  137 |     if (arg.trim().toLowerCase() === 'failure') {
  138 |     await expect(tenantmanagementpage.errormessage).toBeVisible()
  139 |     const errormessage = await tenantmanagementpage.errormessage.textContent()
  140 |     console.log('Error message displayed:' + errormessage)
  141 |   } 
  142 |   else if (arg.trim().toLowerCase() === 'success') {
  143 |     await expect(tenantmanagementpage.adminStepHeading).toBeVisible();
  144 |     const successmessage = await tenantmanagementpage.adminStepHeading.textContent()
  145 |     console.log('Success message displayed:' + successmessage)
  146 |   }
  147 |     }
  148 | );
  149 | 
  150 | 
  151 | When('use fills firstpage details content', async ({}) => {
  152 |  await tenantmanagementpage.enterfirststepdetails()
  153 | });
  154 | 
  155 | When('user  checks mailid field is  disabled', async ({}) => {
  156 |   await tenantmanagementpage.enterTenantname("Test Tenant");
  157 |  await tenantmanagementpage.enterTenantcode("TT002");
  158 |  await tenantmanagementpage.enterTenantdomain("testtenant");
  159 |  await tenantmanagementpage.clickNextstepbutton(); 
  160 |  await tenantmanagementpage.enterOfficialmail("test@example.com")
  161 |  await tenantmanagementpage.enterOfficialphone("1234567890")
  162 |  await tenantmanagementpage.clickNextstepbutton()
  163 |  //await expect(tenantmanagementpage.tenantmail).toBeDisabled()
  164 | });
  165 | 
  166 | Then('user enters the adminpassword {string}', async ({}, adminpassword) => {
  167 |   await tenantmanagementpage.entertenantpassword(adminpassword)
  168 | });
  169 | 
  170 | When('user selects  the next step button and validates the third step content {string}', async ({}, arg) => {
  171 |   await tenantmanagementpage.clickNextstepbutton()
  172 |     if (arg.trim().toLowerCase() === 'failure') {
  173 |     await expect(tenantmanagementpage.passworderror).toBeVisible()
  174 |     const errormessage = await tenantmanagementpage.passworderror.textContent()
  175 |     console.log('Error message displayed:' + errormessage)
  176 |   }
  177 |   else if (arg.trim().toLowerCase() === 'success') {
  178 |     await expect(tenantmanagementpage.subscriptionDbStepHeading).toBeVisible()
  179 |     const successmessage = await tenantmanagementpage.subscriptionDbStepHeading.textContent()
  180 |     console.log('Success message displayed:' + successmessage)
  181 |   }
  182 | });
  183 | 
  184 | When('user selects the database type in subscription plan', async ({}) => {
  185 |   await tenantmanagementpage.enterTenantname("Test Tenant");
  186 |  await tenantmanagementpage.enterTenantcode("TT002");
  187 |  await tenantmanagementpage.enterTenantdomain("testtenant");
  188 |  await tenantmanagementpage.clickNextstepbutton(); 
  189 |  await tenantmanagementpage.enterOfficialmail("test@example.com")
  190 |  await tenantmanagementpage.enterOfficialphone("1234567890")
  191 |  await tenantmanagementpage.clickNextstepbutton()
  192 | await tenantmanagementpage.entertenantpassword("Admin@123")
  193 | await tenantmanagementpage.clickNextstepbutton()
  194 |  //await tenantmanagementpage.clickDatabasestrategy()
  195 | });
  196 | 
  197 | Then('user selects the subscriptiondb  in subscription plan', async ({}) => {
  198 |  await tenantmanagementpage.selectSubscriptionplan('Professional ($49/seat)')
  199 | });
  200 | 
  201 | When('user selects the billing cycle  in subscription plan', async ({}) => {
  202 |  await tenantmanagementpage.selectBillingcycle('Monthly')
  203 | });
  204 | 
  205 | When('user enters the employeelicense number in subscription plan', async ({}) => {
  206 |   await tenantmanagementpage.enterEmployeelicense('10')
  207 | });
  208 | 
  209 | When('user selects the modules and features in subsciption plan', async ({}) => {
  210 |   await tenantmanagementpage.clickNextstepbutton()
  211 |   await tenantmanagementpage.clickModulesfeatures()
  212 | });
  213 | 
  214 | Then('user clicks the povision tenant button and validates tenant created successfully', async ({}) => {
  215 | await tenantmanagementpage.clickProvisiontenantbutton();
  216 | const createdTenant = tenantmanagementpage.tenantRows.filter({hasText: "TT002",});
  217 | await expect(createdTenant).toBeVisible();
  218 | });
  219 | 
  220 | 
  221 | When('user clicks clicks edit icon eye symbol in the tenant management table', async ({}) => {
> 222 |   await tenantmanagementpage.editiconbutton()
      |                              ^ TypeError: tenantmanagementpage.editiconbutton is not a function
  223 | });
  224 | 
  225 | Then('user validates the tenant details in the edit page with details', async ({}) => {
  226 |   await expect(tenantmanagementpage.edittenantdetails).toBeVisible();
  227 |     const cardTexts = await tenantmanagementpage.edittenantdetails.allTextContents();
  228 |     console.log(cardTexts.join('\n'));
  229 | });
  230 | 
  231 | When('user clicks activate and suspended button', async ({}) => {
  232 |   await tenantmanagementpage.activatebutton()
  233 | });
  234 | 
  235 | When('use clicks delete trash button symbol and clicks ok', async ({}) => {
  236 |  await tenantmanagementpage.deletebutton()
  237 | });
  238 | Then('user validates the delete tenant managemnt is permanently deleted fom list', async ({}) => {
  239 | const deletesuccess =await tenantmanagementpage.deletesucess().allTextContents()
  240 | await expect(deletesuccess).toBeVisible();
  241 | console.log("delete successfully:"+deletesuccess)
  242 | });
  243 | 
```