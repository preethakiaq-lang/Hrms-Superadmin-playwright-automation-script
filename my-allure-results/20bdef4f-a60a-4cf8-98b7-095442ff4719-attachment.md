# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Tenantmanagement.feature.spec.js >> HRMS super Admin panel Tenant management >> Add new tenant - <testcase> >> Add new tenant - valid tenant
- Location: .features-gen\features\Tenantmanagement.feature.spec.js:75:9

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Recruitment', exact: true })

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
          - link "Notification Templates" [ref=e82] [cursor=pointer]:
            - /url: /notification_templates
          - link "Analytics & Reports" [ref=e87] [cursor=pointer]:
            - /url: /analytics_reports
          - link "Support & Feedback" [ref=e91] [cursor=pointer]:
            - /url: /support_feedback
        - generic [ref=e97]:
          - generic [ref=e98]: Services Online
          - generic [ref=e101]: 13/13
      - generic [ref=e103]:
        - generic [ref=e104]:
          - generic [ref=e105]:
            - heading "Tenant & Organization Management" [level=1] [ref=e106]
            - paragraph [ref=e107]: Manage multi-tenant isolation strategies, database provisioning, and enterprise plans
          - button "Add New Tenant" [ref=e108] [cursor=pointer]
        - generic [ref=e111]:
          - generic [ref=e113]:
            - paragraph [ref=e114]: Total Tenants
            - heading "9" [level=3] [ref=e115]
            - paragraph [ref=e116]: Registered Organizations
          - generic [ref=e123]:
            - paragraph [ref=e124]: Active Tenants
            - heading "6" [level=3] [ref=e125]
            - paragraph [ref=e126]: Operational Instances
          - generic [ref=e132]:
            - paragraph [ref=e133]: Dedicated DBs
            - heading "3" [level=3] [ref=e134]
            - paragraph [ref=e135]: Separate Tenant Databases
          - generic [ref=e141]:
            - paragraph [ref=e142]: Total Licenses
            - heading "610" [level=3] [ref=e143]
            - paragraph [ref=e144]: Allocated User Seats
        - generic [ref=e151]:
          - textbox "Search tenant name, code, domain, email..." [ref=e156]
          - generic [ref=e157]:
            - combobox [ref=e158] [cursor=pointer]:
              - option "All Statuses" [selected]
              - option "Active"
              - option "Suspended / Inactive"
            - combobox [ref=e159] [cursor=pointer]:
              - option "All DB Strategies" [selected]
              - option "Shared Database"
              - option "Dedicated Database"
        - generic [ref=e160]:
          - table [ref=e162]:
            - rowgroup [ref=e163]:
              - row [ref=e164]:
                - columnheader "Organization" [ref=e165]
                - columnheader "Tenant Code" [ref=e166]
                - columnheader "Domain" [ref=e167]
                - columnheader "Database Strategy" [ref=e168]
                - columnheader "Plan & Licenses" [ref=e169]
                - columnheader "Status" [ref=e170]
                - columnheader "Created Date" [ref=e171]
                - columnheader "Actions" [ref=e172]
            - rowgroup [ref=e173]:
              - row [ref=e174]:
                - cell "S Siva Tech Corp siva@gmail.com" [ref=e175]:
                  - generic [ref=e176]:
                    - generic [ref=e177]: S
                    - generic [ref=e178]:
                      - generic [ref=e179]: Siva Tech Corp
                      - generic [ref=e180]: siva@gmail.com
                - cell "SIVATECH0001" [ref=e181]
                - cell "sivatech .hrms.com" [ref=e182]:
                  - generic [ref=e183]:
                    - generic [ref=e184]: sivatech
                    - generic [ref=e185]: .hrms.com
                - cell "Dedicated DB" [ref=e186]
                - cell "Enterprise 100 seats" [ref=e192]:
                  - generic [ref=e193]: Enterprise
                  - generic [ref=e194]: 100 seats
                - cell "Active" [ref=e195]
                - cell "12/30/2026" [ref=e197]
                - cell [ref=e198]:
                  - generic [ref=e199]:
                    - button "View Details" [ref=e200] [cursor=pointer]
                    - button "Suspend Tenant" [ref=e204] [cursor=pointer]
                    - button "Archive Tenant" [ref=e207] [cursor=pointer]
              - row [ref=e211]:
                - cell "V Vikas Tech Corp info@vikash.com" [ref=e212]:
                  - generic [ref=e213]:
                    - generic [ref=e214]: V
                    - generic [ref=e215]:
                      - generic [ref=e216]: Vikas Tech Corp
                      - generic [ref=e217]: info@vikash.com
                - cell "VIKAS001" [ref=e218]
                - cell "vikashtech .hrms.com" [ref=e219]:
                  - generic [ref=e220]:
                    - generic [ref=e221]: vikashtech
                    - generic [ref=e222]: .hrms.com
                - cell "Shared DB" [ref=e223]
                - cell "Enterprise 100 seats" [ref=e230]:
                  - generic [ref=e231]: Enterprise
                  - generic [ref=e232]: 100 seats
                - cell "Active" [ref=e233]
                - cell "12/30/2026" [ref=e235]
                - cell [ref=e236]:
                  - generic [ref=e237]:
                    - button "View Details" [ref=e238] [cursor=pointer]
                    - button "Suspend Tenant" [ref=e242] [cursor=pointer]
                    - button "Archive Tenant" [ref=e245] [cursor=pointer]
              - row [ref=e249]:
                - cell "D Dedicated Tech Corp owner@dedicatedtech.com" [ref=e250]:
                  - generic [ref=e251]:
                    - generic [ref=e252]: D
                    - generic [ref=e253]:
                      - generic [ref=e254]: Dedicated Tech Corp
                      - generic [ref=e255]: owner@dedicatedtech.com
                - cell "DEDICATED01" [ref=e256]
                - cell "dedicatedtech .hrms.com" [ref=e257]:
                  - generic [ref=e258]:
                    - generic [ref=e259]: dedicatedtech
                    - generic [ref=e260]: .hrms.com
                - cell "Dedicated DB" [ref=e261]
                - cell "Enterprise 100 seats" [ref=e267]:
                  - generic [ref=e268]: Enterprise
                  - generic [ref=e269]: 100 seats
                - cell "Active" [ref=e270]
                - cell "12/30/2026" [ref=e272]
                - cell [ref=e273]:
                  - generic [ref=e274]:
                    - button "View Details" [ref=e275] [cursor=pointer]
                    - button "Suspend Tenant" [ref=e279] [cursor=pointer]
                    - button "Archive Tenant" [ref=e282] [cursor=pointer]
              - row [ref=e286]:
                - cell "S Shared Tech Corp owner@sharedtech.com" [ref=e287]:
                  - generic [ref=e288]:
                    - generic [ref=e289]: S
                    - generic [ref=e290]:
                      - generic [ref=e291]: Shared Tech Corp
                      - generic [ref=e292]: owner@sharedtech.com
                - cell "SHARED01" [ref=e293]
                - cell "sharedtech .hrms.com" [ref=e294]:
                  - generic [ref=e295]:
                    - generic [ref=e296]: sharedtech
                    - generic [ref=e297]: .hrms.com
                - cell "Shared DB" [ref=e298]
                - cell "Enterprise 100 seats" [ref=e305]:
                  - generic [ref=e306]: Enterprise
                  - generic [ref=e307]: 100 seats
                - cell "Active" [ref=e308]
                - cell "12/30/2026" [ref=e310]
                - cell [ref=e311]:
                  - generic [ref=e312]:
                    - button "View Details" [ref=e313] [cursor=pointer]
                    - button "Suspend Tenant" [ref=e317] [cursor=pointer]
                    - button "Archive Tenant" [ref=e320] [cursor=pointer]
              - row [ref=e324]:
                - cell "T Test Tenant test@example.com" [ref=e325]:
                  - generic [ref=e326]:
                    - generic [ref=e327]: T
                    - generic [ref=e328]:
                      - generic [ref=e329]: Test Tenant
                      - generic [ref=e330]: test@example.com
                - cell "TT002" [ref=e331]
                - cell "testtenant .hrms.com" [ref=e332]:
                  - generic [ref=e333]:
                    - generic [ref=e334]: testtenant
                    - generic [ref=e335]: .hrms.com
                - cell "Shared DB" [ref=e336]
                - cell "Professional 10 seats" [ref=e343]:
                  - generic [ref=e344]: Professional
                  - generic [ref=e345]: 10 seats
                - cell "Suspended" [ref=e346]
                - cell "12/23/2026" [ref=e348]
                - cell [ref=e349]:
                  - generic [ref=e350]:
                    - button "View Details" [ref=e351] [cursor=pointer]
                    - button "Activate Tenant" [ref=e355] [cursor=pointer]
                    - button "Archive Tenant" [ref=e358] [cursor=pointer]
              - row [ref=e362]:
                - cell "Z zczvczxv preetha.kiaq@gmail.com" [ref=e363]:
                  - generic [ref=e364]:
                    - generic [ref=e365]: Z
                    - generic [ref=e366]:
                      - generic [ref=e367]: zczvczxv
                      - generic [ref=e368]: preetha.kiaq@gmail.com
                - cell "XVCXV" [ref=e369]
                - cell "vxvx .hrms.com" [ref=e370]:
                  - generic [ref=e371]:
                    - generic [ref=e372]: vxvx
                    - generic [ref=e373]: .hrms.com
                - cell "Dedicated DB" [ref=e374]
                - cell "Professional 50 seats" [ref=e380]:
                  - generic [ref=e381]: Professional
                  - generic [ref=e382]: 50 seats
                - cell "Active" [ref=e383]
                - cell "12/23/2026" [ref=e385]
                - cell [ref=e386]:
                  - generic [ref=e387]:
                    - button "View Details" [ref=e388] [cursor=pointer]
                    - button "Suspend Tenant" [ref=e392] [cursor=pointer]
                    - button "Archive Tenant" [ref=e395] [cursor=pointer]
              - row [ref=e399]:
                - cell "C company office@gmail.com" [ref=e400]:
                  - generic [ref=e401]:
                    - generic [ref=e402]: C
                    - generic [ref=e403]:
                      - generic [ref=e404]: company
                      - generic [ref=e405]: office@gmail.com
                - cell "12345" [ref=e406]
                - cell "hr .hrms.com" [ref=e407]:
                  - generic [ref=e408]:
                    - generic [ref=e409]: hr
                    - generic [ref=e410]: .hrms.com
                - cell "Shared DB" [ref=e411]
                - cell "Business 50 seats" [ref=e418]:
                  - generic [ref=e419]: Business
                  - generic [ref=e420]: 50 seats
                - cell "Suspended" [ref=e421]
                - cell "12/22/2026" [ref=e423]
                - cell [ref=e424]:
                  - generic [ref=e425]:
                    - button "View Details" [ref=e426] [cursor=pointer]
                    - button "Activate Tenant" [ref=e430] [cursor=pointer]
                    - button "Archive Tenant" [ref=e433] [cursor=pointer]
              - row [ref=e437]:
                - cell "T Test 1 test@gmail.com" [ref=e438]:
                  - generic [ref=e439]:
                    - generic [ref=e440]: T
                    - generic [ref=e441]:
                      - generic [ref=e442]: Test 1
                      - generic [ref=e443]: test@gmail.com
                - cell "TEST10002" [ref=e444]
                - cell "testtech2 .hrms.com" [ref=e445]:
                  - generic [ref=e446]:
                    - generic [ref=e447]: testtech2
                    - generic [ref=e448]: .hrms.com
                - cell "Shared DB" [ref=e449]
                - cell "Professional 50 seats" [ref=e456]:
                  - generic [ref=e457]: Professional
                  - generic [ref=e458]: 50 seats
                - cell "Suspended" [ref=e459]
                - cell "12/17/2026" [ref=e461]
                - cell [ref=e462]:
                  - generic [ref=e463]:
                    - button "View Details" [ref=e464] [cursor=pointer]
                    - button "Activate Tenant" [ref=e468] [cursor=pointer]
                    - button "Archive Tenant" [ref=e471] [cursor=pointer]
              - row [ref=e475]:
                - cell "T Test Tech sivashankarrajendran13@gmail.com" [ref=e476]:
                  - generic [ref=e477]:
                    - generic [ref=e478]: T
                    - generic [ref=e479]:
                      - generic [ref=e480]: Test Tech
                      - generic [ref=e481]: sivashankarrajendran13@gmail.com
                - cell "TESTTECH0001" [ref=e482]
                - cell "testtech .hrms.com" [ref=e483]:
                  - generic [ref=e484]:
                    - generic [ref=e485]: testtech
                    - generic [ref=e486]: .hrms.com
                - cell "Shared DB" [ref=e487]
                - cell "Professional 50 seats" [ref=e494]:
                  - generic [ref=e495]: Professional
                  - generic [ref=e496]: 50 seats
                - cell "Active" [ref=e497]
                - cell "12/17/2026" [ref=e499]
                - cell [ref=e500]:
                  - generic [ref=e501]:
                    - button "View Details" [ref=e502] [cursor=pointer]
                    - button "Suspend Tenant" [ref=e506] [cursor=pointer]
                    - button "Archive Tenant" [ref=e509] [cursor=pointer]
          - generic [ref=e513]:
            - generic [ref=e514]:
              - text: Showing
              - strong [ref=e515]: "9"
              - text: of
              - strong [ref=e516]: "9"
              - text: tenants
            - generic [ref=e517]:
              - button [disabled] [ref=e518] [cursor=pointer]
              - generic [ref=e521]: Page 1 of 1
              - button [disabled] [ref=e522] [cursor=pointer]
        - generic [ref=e526]:
          - generic [ref=e527]:
            - generic [ref=e528]:
              - heading "Add New Tenant" [level=2] [ref=e529]
              - paragraph [ref=e530]: Provision a new enterprise tenant organization with database strategy
            - button [ref=e531]
          - generic [ref=e535]:
            - generic [ref=e536]: Company
            - generic [ref=e543]: Contact
            - generic [ref=e550]: Admin
            - generic [ref=e558]:
              - generic [ref=e559]: "4"
              - generic [ref=e560]: Subscription & DB
            - generic [ref=e563]:
              - generic [ref=e564]: "5"
              - generic [ref=e565]: Modules
          - generic [ref=e566]:
            - heading "4. Multi-Tenant Database Strategy & Subscription" [level=3] [ref=e567]
            - generic [ref=e568]:
              - generic [ref=e569]: Select Database Strategy *
              - generic [ref=e570]:
                - generic [ref=e571] [cursor=pointer]:
                  - heading "Shared Database (Standard)" [level=4] [ref=e577]
                  - paragraph [ref=e578]:
                    - text: Uses the platform shared PostgreSQL database with secure row-level isolation via
                    - code [ref=e579]: tenant_id
                    - text: .
                  - generic [ref=e580]: ✓ Cost-efficient • Instant Provisioning
                - generic [ref=e581] [cursor=pointer]:
                  - heading "Separate Dedicated Database" [level=4] [ref=e586]
                  - paragraph [ref=e587]: Provisions an isolated PostgreSQL database with dedicated schema, connection pool, and independent data storage.
                  - generic [ref=e588]: ✓ Maximum Data Isolation • Enterprise Grade
            - generic [ref=e589]:
              - generic [ref=e590]:
                - generic [ref=e591]: Plan
                - combobox [ref=e592]:
                  - option "Professional ($49/seat)" [selected]
                  - option "Business ($79/seat)"
                  - option "Enterprise ($129/seat)"
                  - option "14-Day Free Trial"
              - generic [ref=e593]:
                - generic [ref=e594]: Billing Cycle
                - combobox [ref=e595]:
                  - option "Monthly" [selected]
                  - option "Yearly (20% Discount)"
              - generic [ref=e596]:
                - generic [ref=e597]: Employee Licenses
                - spinbutton [active] [ref=e598]: "50"
          - generic [ref=e599]:
            - generic [ref=e600]: Step 4 of 5
            - generic [ref=e601]:
              - button "Previous" [ref=e602] [cursor=pointer]
              - button "Next Step" [ref=e603] [cursor=pointer]
```

# Test source

```ts
  202 | });
  203 | 
  204 | When('user selects the billing cycle  in subscription plan', async ({}) => {
  205 |  await tenantmanagementpage.selectBillingcycle('Monthly')
  206 | });
  207 | 
  208 | When('user enters the employeelicense number in subscription plan', async ({}) => {
  209 |   await tenantmanagementpage.enterEmployeelicense('10')
  210 | });
  211 | 
  212 | When('user selects the modules and features in subsciption plan', async ({}) => {
  213 |   await tenantmanagementpage.clickNextstepbutton()
  214 |   await tenantmanagementpage.clickModulesfeatures()
  215 | });
  216 | 
  217 | Then('user clicks the povision tenant button and validates tenant created successfully', async ({}) => {
  218 | await tenantmanagementpage.clickProvisiontenantbutton();
  219 | const createdTenant = tenantmanagementpage.tenantRows.filter({hasText: "TT002",});
  220 | await expect(createdTenant).toBeVisible();
  221 | });
  222 | 
  223 | 
  224 | When('user clicks clicks edit icon eye symbol in the tenant management table', async ({}) => {
  225 |   await tenantmanagementpage.verifyclickediticonbutton()
  226 | });
  227 | 
  228 | Then('user validates the tenant details in the edit page with details', async ({}) => {
  229 |   await expect(tenantmanagementpage.edittenantdetails).toBeVisible();
  230 |     const cardTexts = await tenantmanagementpage.edittenantdetails.allTextContents();
  231 |     console.log(cardTexts.join('\n'));
  232 | });
  233 | 
  234 | When('user clicks activate and suspended button', async ({}) => {
  235 |   await tenantmanagementpage.verifyactivatebutton()
  236 | });
  237 | 
  238 | When('use clicks delete trash button symbol and clicks ok', async ({}) => {
  239 |  await tenantmanagementpage.verifydeleteiconbutton()
  240 |  await dialog.dismiss();
  241 | });
  242 | Then('user validates the delete tenant managemnt is permanently deleted fom list', async ({}) => {
  243 | const deletesuccess =await tenantmanagementpage.deletesucess().allTextContents()
  244 | await expect(deletesuccess).toBeVisible();
  245 | console.log("delete successfully:"+deletesuccess)
  246 | });
  247 | 
  248 | When('user fills the tenant wizard up to step {string} with the details', async ({}, arg, dataTable) => {
  249 |   const lastStep = Number(arg);
  250 |   const details = dataTable.rowsHash();
  251 |   tenantWizardDetails = details;
  252 | 
  253 |   if (!Number.isInteger(lastStep) || lastStep < 1 || lastStep > 5) {
  254 |     throw new Error(`Unsupported tenant wizard step: ${arg}`);
  255 |   }
  256 | 
  257 |   const hasValue = (value) => value !== undefined && value.trim() !== '';
  258 |   const isPlaceholder = (value) => value.startsWith('REPLACE_');
  259 | 
  260 |   await tenantmanagementpage.enterTenantname(details.tenantname ?? '');
  261 |   await tenantmanagementpage.enterTenantcode(details.tenantcode ?? '');
  262 |   await tenantmanagementpage.enterTenantdomain(details.domainname ?? '');
  263 |   if (hasValue(details.industrytype)) {
  264 |     await tenantmanagementpage.selectIndustrytype(details.industrytype);
  265 |   }
  266 |   if (hasValue(details.countrytype)) {
  267 |     await tenantmanagementpage.selectCountrytype(details.countrytype);
  268 |   }
  269 |   await tenantmanagementpage.clickNextstepbutton();
  270 |   if (lastStep === 1) return;
  271 | 
  272 |   await tenantmanagementpage.enterOfficialmail(details.officialmail ?? '');
  273 |   if (hasValue(details.officialphone)) {
  274 |     await tenantmanagementpage.enterOfficialphone(details.officialphone);
  275 |   }
  276 |   if (hasValue(details.currencytype)) {
  277 |     await tenantmanagementpage.selectCurrencytype(details.currencytype);
  278 |   }
  279 |   if (hasValue(details.timezone)) {
  280 |     await tenantmanagementpage.selectTimezone(details.timezone);
  281 |   }
  282 |   await tenantmanagementpage.clickNextstepbutton();
  283 |   if (lastStep === 2) return;
  284 | 
  285 |   await tenantmanagementpage.entertenantpassword(details.adminpassword ?? '');
  286 |   await tenantmanagementpage.clickNextstepbutton();
  287 |   if (lastStep === 3) return;
  288 | 
  289 |   if (hasValue(details.databasetype) && !isPlaceholder(details.databasetype)) {
  290 |     await tenantmanagementpage.page.getByText(details.databasetype, { exact: true }).click();
  291 |   }
  292 |   if (hasValue(details.subscription) && !isPlaceholder(details.subscription)) {
  293 |     await tenantmanagementpage.selectSubscriptionplan(details.subscription);
  294 |   }
  295 |   if (hasValue(details.billingcycle) && !isPlaceholder(details.billingcycle)) {
  296 |     await tenantmanagementpage.selectBillingcycle(details.billingcycle);
  297 |   }
  298 |   if (hasValue(details.licences)) {
  299 |     await tenantmanagementpage.enterEmployeelicense(details.licences);
  300 |   }
  301 |   if (hasValue(details.module) && !isPlaceholder(details.module)) {
> 302 |     await tenantmanagementpage.page.getByRole('button', { name: details.module, exact: true }).click();
      |                                                                                                ^ Error: locator.click: Test timeout of 60000ms exceeded.
  303 |   }
  304 | 
  305 |   if (lastStep === 5) {
  306 |     await tenantmanagementpage.clickProvisiontenantbutton();
  307 |   }
  308 | });
  309 | 
  310 | Then('user validates step {string} result is {string}', async ({}, arg, result) => {
  311 |   const step = Number(arg);
  312 | 
  313 |   if (result.trim().toLowerCase() === 'failure') {
  314 |     if (step === 3) {
  315 |       await expect(tenantmanagementpage.passworderror).toBeVisible();
  316 |     } else if (step === 2) {
  317 |       const emailIsInvalid = await tenantmanagementpage.officialmail.evaluate((input) => !input.checkValidity());
  318 |       expect(emailIsInvalid).toBe(true);
  319 |     } else {
  320 |       await expect(tenantmanagementpage.errormessage).toBeVisible();
  321 |     }
  322 |     return;
  323 |   }
  324 | 
  325 |   if (result.trim().toLowerCase() !== 'success') {
  326 |     throw new Error(`Unsupported tenant wizard result: ${result}`);
  327 |   }
  328 |   if (step !== 5 || !tenantWizardDetails?.tenantcode) {
  329 |     throw new Error(`Success validation requires a completed step 5 and tenant code (step: ${arg})`);
  330 |   }
  331 | 
  332 |   const createdTenant = tenantmanagementpage.tenantRows.filter({
  333 |     hasText: tenantWizardDetails.tenantcode,
  334 |   });
  335 |   await expect(createdTenant).toBeVisible();
  336 | });
  337 | 
```