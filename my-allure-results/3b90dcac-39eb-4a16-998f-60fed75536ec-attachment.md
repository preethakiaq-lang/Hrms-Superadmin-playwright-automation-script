# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Subscription.feature.spec.js >> HRMS super Admin panel subscription management >> verify subscription page content edit option >> Example #1
- Location: .features-gen\features\Subscription.feature.spec.js:41:9

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//button[text()=\'Save System Settings\']')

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
            - heading "Subscription & Plan Management" [level=1] [ref=e106]
            - paragraph [ref=e111]: Configure subscription tiers, manage real-time billing transactions, and inspect platform telemetry
          - generic [ref=e112]:
            - button "Refresh" [ref=e113] [cursor=pointer]
            - button "New Subscription Plan" [ref=e119] [cursor=pointer]
        - generic [ref=e121]:
          - button "Subscription Tiers & Features" [ref=e122] [cursor=pointer]
          - button "Billing & MRR Overview" [ref=e123] [cursor=pointer]
          - button "Transactions & Invoices" [ref=e124] [cursor=pointer]
        - generic [ref=e125]:
          - generic [ref=e126]:
            - generic [ref=e127]:
              - generic [ref=e128]:
                - generic [ref=e129]: CXCDDCV
                - generic [ref=e130]:
                  - button "Edit Plan" [ref=e131]
                  - button "Delete Plan" [ref=e134]
              - heading "CXCDDCV" [level=3] [ref=e138]
              - paragraph [ref=e139]: This is an updated test plan description
              - generic [ref=e140]:
                - generic [ref=e141]: $0.00
                - generic [ref=e142]: / USD month
              - generic [ref=e143]:
                - generic [ref=e144]: Features & Limits
                - text: Default standard access
            - generic [ref=e145]:
              - generic [ref=e146]: Version 1
              - generic [ref=e147]: Active
          - generic [ref=e148]:
            - generic [ref=e149]:
              - generic [ref=e150]:
                - generic [ref=e151]: VHMBH
                - generic [ref=e152]:
                  - button "Edit Plan" [ref=e153]
                  - button "Delete Plan" [ref=e156]
              - heading "VHMBH" [level=3] [ref=e160]
              - paragraph [ref=e161]: Core HR plan
              - generic [ref=e162]:
                - generic [ref=e163]: $0.00
                - generic [ref=e164]: / USD month
              - generic [ref=e165]:
                - generic [ref=e166]: Features & Limits
                - text: Default standard access
            - generic [ref=e167]:
              - generic [ref=e168]: Version 1
              - generic [ref=e169]: Active
          - generic [ref=e170]:
            - generic [ref=e171]:
              - generic [ref=e172]:
                - generic [ref=e173]: STARTER
                - generic [ref=e174]:
                  - button "Edit Plan" [ref=e175]
                  - button "Delete Plan" [ref=e178]
              - heading "Starter Tier" [level=3] [ref=e182]
              - paragraph [ref=e183]: Essential HR, time, attendance, shifts, and asset tracking for growing teams
              - generic [ref=e184]:
                - generic [ref=e185]: $29.00
                - generic [ref=e186]: / USD month
              - generic [ref=e187]:
                - generic [ref=e188]: Features & Limits
                - generic [ref=e189]:
                  - generic [ref=e190]: EMPLOYEE MANAGEMENT
                  - generic [ref=e194]: "1"
                - generic [ref=e195]:
                  - generic [ref=e196]: DEPARTMENT MANAGEMENT
                  - generic [ref=e200]: "1"
                - generic [ref=e201]:
                  - generic [ref=e202]: ATTENDANCE TRACKING
                  - generic [ref=e206]: "1"
                - generic [ref=e207]:
                  - generic [ref=e208]: TIMESHEET MANAGEMENT
                  - generic [ref=e212]: "1"
                - generic [ref=e213]:
                  - generic [ref=e214]: SHIFT MANAGEMENT
                  - generic [ref=e218]: "1"
                - generic [ref=e219]:
                  - generic [ref=e220]: LEAVE MANAGEMENT
                  - generic [ref=e224]: "1"
                - generic [ref=e225]: + 7 additional features
            - generic [ref=e226]:
              - generic [ref=e227]: Version 1
              - generic [ref=e228]: Active
          - generic [ref=e229]:
            - generic [ref=e230]:
              - generic [ref=e231]:
                - generic [ref=e232]: PROFESSIONAL
                - generic [ref=e233]:
                  - button "Edit Plan" [ref=e234]
                  - button "Delete Plan" [ref=e237]
              - heading "Professional Tier" [level=3] [ref=e241]
              - paragraph [ref=e242]: Complete HRMS suite with Payroll, Performance Appraisals, Training, and Analytics
              - generic [ref=e243]:
                - generic [ref=e244]: $99.00
                - generic [ref=e245]: / USD month
              - generic [ref=e246]:
                - generic [ref=e247]: Features & Limits
                - generic [ref=e248]:
                  - generic [ref=e249]: ASSET MANAGEMENT
                  - generic [ref=e253]: "1"
                - generic [ref=e254]:
                  - generic [ref=e255]: ANALYTICS REPORTS
                  - generic [ref=e259]: "1"
                - generic [ref=e260]:
                  - generic [ref=e261]: AUDIT LOGS
                  - generic [ref=e265]: "1"
                - generic [ref=e266]:
                  - generic [ref=e267]: CUSTOM ROLES
                  - generic [ref=e271]: "1"
                - generic [ref=e272]:
                  - generic [ref=e273]: MAX EMPLOYEES
                  - generic [ref=e277]: "100"
                - generic [ref=e278]:
                  - generic [ref=e279]: STORAGE LIMIT GB
                  - generic [ref=e283]: "50"
                - generic [ref=e284]: + 12 additional features
            - generic [ref=e285]:
              - generic [ref=e286]: Version 1
              - generic [ref=e287]: Active
          - generic [ref=e288]:
            - generic [ref=e289]:
              - generic [ref=e290]:
                - generic [ref=e291]: PLAN001
                - generic [ref=e292]:
                  - button "Edit Plan" [ref=e293]
                  - button "Delete Plan" [ref=e296]
              - heading "PLAN001" [level=3] [ref=e300]
              - paragraph [ref=e301]: Core HR plan
              - generic [ref=e302]:
                - generic [ref=e303]: $100.00
                - generic [ref=e304]: / USD month
              - generic [ref=e305]:
                - generic [ref=e306]: Features & Limits
                - text: Default standard access
            - generic [ref=e307]:
              - generic [ref=e308]: Version 1
              - generic [ref=e309]: Active
          - generic [ref=e310]:
            - generic [ref=e311]:
              - generic [ref=e312]:
                - generic [ref=e313]: PLAN002
                - generic [ref=e314]:
                  - button "Edit Plan" [ref=e315]
                  - button "Delete Plan" [ref=e318]
              - heading "PLAN002" [level=3] [ref=e322]
              - paragraph [ref=e323]: Core HR plan
              - generic [ref=e324]:
                - generic [ref=e325]: $100.00
                - generic [ref=e326]: / USD month
              - generic [ref=e327]:
                - generic [ref=e328]: Features & Limits
                - text: Default standard access
            - generic [ref=e329]:
              - generic [ref=e330]: Version 1
              - generic [ref=e331]: Active
          - generic [ref=e332]:
            - generic [ref=e333]:
              - generic [ref=e334]:
                - generic [ref=e335]: ENTERPRISE
                - generic [ref=e336]:
                  - button "Edit Plan" [ref=e337]
                  - button "Delete Plan" [ref=e340]
              - heading "Enterprise Tier" [level=3] [ref=e344]
              - paragraph [ref=e345]: Uncapped enterprise edition with ATS Recruitment, Grievances, Exits, API & SSO
              - generic [ref=e346]:
                - generic [ref=e347]: $299.00
                - generic [ref=e348]: / USD month
              - generic [ref=e349]:
                - generic [ref=e350]: Features & Limits
                - generic [ref=e351]:
                  - generic [ref=e352]: SHIFT MANAGEMENT
                  - generic [ref=e356]: "1"
                - generic [ref=e357]:
                  - generic [ref=e358]: LEAVE MANAGEMENT
                  - generic [ref=e362]: "1"
                - generic [ref=e363]:
                  - generic [ref=e364]: PAYROLL MANAGEMENT
                  - generic [ref=e368]: "1"
                - generic [ref=e369]:
                  - generic [ref=e370]: RECRUITMENT MANAGEMENT
                  - generic [ref=e374]: "1"
                - generic [ref=e375]:
                  - generic [ref=e376]: PERFORMANCE MANAGEMENT
                  - generic [ref=e380]: "1"
                - generic [ref=e381]:
                  - generic [ref=e382]: TRAINING MANAGEMENT
                  - generic [ref=e386]: "1"
                - generic [ref=e387]: + 17 additional features
            - generic [ref=e388]:
              - generic [ref=e389]: Version 1
              - generic [ref=e390]: Active
        - generic [ref=e392]:
          - generic [ref=e393]:
            - heading "Edit Subscription Plan" [level=3] [ref=e394]
            - button [ref=e395]
          - generic [ref=e399]:
            - generic [ref=e400]:
              - generic [ref=e401]: Plan Code
              - textbox "e.g. ENTERPRISE_PLUS" [disabled] [ref=e402]: CXCDDCV
            - generic [ref=e403]:
              - generic [ref=e404]: Display Name
              - textbox "e.g. Enterprise Plus Tier" [ref=e405]: CXCDDCV
            - generic [ref=e406]:
              - generic [ref=e407]:
                - generic [ref=e408]: Monthly Price
                - spinbutton [ref=e409]: "0.00"
              - generic [ref=e410]:
                - generic [ref=e411]: Currency
                - textbox [ref=e412]: USD
            - generic [ref=e413]:
              - generic [ref=e414]: Description
              - textbox "Summary of modules and capabilities provided" [active] [ref=e415]: This is an updated test plan description
            - generic [ref=e416]:
              - button "Cancel" [ref=e417]
              - button "Save Changes" [ref=e418] [cursor=pointer]
```

# Test source

```ts
  141 | Then('user enters the PayPal client secret {string}', async ({}, paypalclientsecret) => {
  142 |   await profilepage.paypalclientsecret.fill(paypalclientsecret);
  143 | });
  144 | 
  145 | When('user clicks the Save Payment Settings button', async ({}) => {
  146 |   await profilepage.savebuttonpayment.click();
  147 | });
  148 | 
  149 | Then('user validates payment settings {string}', async ({}, paymentsettingsmessage) => {
  150 |  await expect(profilepage.paymentsettingsmessage).toBeVisible();
  151 |  const validationmessage = await profilepage.paymentsettingsmessage.textContent();
  152 |  console.log("Validation Message:", validationmessage);
  153 | });
  154 | 
  155 | When('user selects the Storage tab', async ({}) => {
  156 |  await profilepage.verifystoragebutton();   
  157 | });
  158 | 
  159 | Then('user selects the storage provider {string}', async ({}, storageprovider) => {
  160 |   await profilepage.storageprovider.selectOption(storageprovider);
  161 | });
  162 | 
  163 | Then('user enters the bucket name {string}', async ({}, bucketname) => {
  164 |   await profilepage.bucketname.fill(bucketname);
  165 | });
  166 | 
  167 | 
  168 | 
  169 | Then('user enters the region {string}', async ({}, region) => {
  170 |   await profilepage.region.fill(region);
  171 | });
  172 | 
  173 | Then('user enters the CDN URL {string}', async ({}, cdnurl) => {
  174 |   await profilepage.cdnurl.fill(cdnurl);
  175 | });
  176 | 
  177 | Then('user enters the access key ID {string}', async ({}, accesskeyid) => {
  178 |   await profilepage.accesskeyid.fill(accesskeyid);
  179 | });
  180 | 
  181 | Then('user enters the secret access key {string}', async ({}, secretaccesskey) => {
  182 |   await profilepage.secretaccesskey.fill(secretaccesskey);
  183 | });
  184 | 
  185 | Then('user enters the maximum file size {string}', async ({}, maxfilesize) => {
  186 |   await profilepage.maxfilesize.fill(maxfilesize);
  187 | });
  188 | 
  189 | Then('user enters the allowed file types {string}', async ({}, allowedfiletypes) => {
  190 |   await profilepage.allowedfiletypes.fill(allowedfiletypes);
  191 | });
  192 | 
  193 | When('user clicks the Save Storage Settings button', async ({}) => {
  194 |   await profilepage.savebuttonstorage.click();
  195 | });
  196 | 
  197 | 
  198 | 
  199 | When('user selects the System tab', async ({}) => {
  200 |   await profilepage.verifysystembutton();
  201 | });
  202 | 
  203 | Then('user changes Maintenance Mode to {string}', async ({}, maintenancemode) => {
  204 |   await profilepage.maintenancetogglebutton.click();
  205 | });
  206 | 
  207 | Then('user changes Allow New Registrations to {string}', async ({}, allownewregistrations) => {
  208 |   await profilepage.allownewregistrationtogglebutton.click();
  209 | });
  210 | 
  211 | Then('user changes Public API Access to {string}', async ({}, publicapiaccess) => {
  212 |   await profilepage.publicapiaccessToggle.click();
  213 | });
  214 | 
  215 | Then('user changes Email Notifications to {string}', async ({}, emailnotifications) => {
  216 |   await profilepage.emailnotificationtogglebutton.click();
  217 | });
  218 | 
  219 | Then('user changes SMS Notifications to {string}', async ({}, smsnotifications) => {
  220 |   await profilepage.smsnotificationtogglebutton.click();
  221 | });
  222 | 
  223 | Then('user changes Enforce 2FA to {string}', async ({}, enforce2fa) => {
  224 |  await profilepage.enforce2fatogglebutton.click();
  225 | });
  226 | 
  227 | Then('user validates all system toggle states', async ({}) => {
  228 |  await expect(profilepage.maintenancetogglebutton).toBeVisible();
  229 |  await expect(profilepage.allownewregistrationtogglebutton).toBeVisible();
  230 |  await expect(profilepage.publicapiaccessToggle).toBeVisible();
  231 |  await expect(profilepage.emailnotificationtogglebutton).toBeVisible();
  232 |  await expect(profilepage.smsnotificationtogglebutton).toBeVisible();
  233 |  await expect(profilepage.enforce2fatogglebutton).toBeVisible();
  234 | });
  235 | 
  236 | When('user enters the subscription plancode  {string}', async ({}, subscriptionplancode) => {
  237 |  await profilepage.subscriptionplancode.fill(subscriptionplancode);
  238 | });
  239 | 
  240 | Then('user validates the subscription updated with editstatus {string}', async ({}, editstatus) => {
> 241 |   await profilepage.savesystembutton.click();
      |                                      ^ Error: locator.click: Test timeout of 30000ms exceeded.
  242 | });
```