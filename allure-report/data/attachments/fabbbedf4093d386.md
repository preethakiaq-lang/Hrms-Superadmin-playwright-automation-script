# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Subscription.feature.spec.js >> HRMS super Admin panel subscription management >> verify subscription page content edit option >> Example #2
- Location: .features-gen\features\Subscription.feature.spec.js:51:9

# Error details

```
TypeError: Cannot read properties of undefined (reading 'fill')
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
            - heading "Subscription & Plan Management" [level=1] [ref=e117]
            - paragraph [ref=e122]: Configure subscription tiers, manage real-time billing transactions, and inspect platform telemetry
          - generic [ref=e123]:
            - button "Refresh" [ref=e124] [cursor=pointer]
            - button "New Subscription Plan" [ref=e130] [cursor=pointer]
        - generic [ref=e132]:
          - button "Subscription Tiers & Features" [ref=e133] [cursor=pointer]
          - button "Billing & MRR Overview" [ref=e134] [cursor=pointer]
          - button "Transactions & Invoices" [ref=e135] [cursor=pointer]
        - generic [ref=e136]:
          - generic [ref=e137]:
            - generic [ref=e138]:
              - generic [ref=e139]:
                - generic [ref=e140]: CXCDDCV
                - generic [ref=e141]:
                  - button "Edit Plan" [active] [ref=e142]
                  - button "Delete Plan" [ref=e145]
              - heading "CXCDDCV" [level=3] [ref=e149]
              - paragraph [ref=e150]: Core HR plan
              - generic [ref=e151]:
                - generic [ref=e152]: $0.00
                - generic [ref=e153]: / USD month
              - generic [ref=e154]:
                - generic [ref=e155]: Features & Limits
                - text: Default standard access
            - generic [ref=e156]:
              - generic [ref=e157]: Version 1
              - generic [ref=e158]: Active
          - generic [ref=e159]:
            - generic [ref=e160]:
              - generic [ref=e161]:
                - generic [ref=e162]: VHMBH
                - generic [ref=e163]:
                  - button "Edit Plan" [ref=e164]
                  - button "Delete Plan" [ref=e167]
              - heading "VHMBH" [level=3] [ref=e171]
              - paragraph [ref=e172]: Core HR plan
              - generic [ref=e173]:
                - generic [ref=e174]: $0.00
                - generic [ref=e175]: / USD month
              - generic [ref=e176]:
                - generic [ref=e177]: Features & Limits
                - text: Default standard access
            - generic [ref=e178]:
              - generic [ref=e179]: Version 1
              - generic [ref=e180]: Active
          - generic [ref=e181]:
            - generic [ref=e182]:
              - generic [ref=e183]:
                - generic [ref=e184]: STARTER
                - generic [ref=e185]:
                  - button "Edit Plan" [ref=e186]
                  - button "Delete Plan" [ref=e189]
              - heading "Starter Tier" [level=3] [ref=e193]
              - paragraph [ref=e194]: Essential HR, time, attendance, shifts, and asset tracking for growing teams
              - generic [ref=e195]:
                - generic [ref=e196]: $29.00
                - generic [ref=e197]: / USD month
              - generic [ref=e198]:
                - generic [ref=e199]: Features & Limits
                - generic [ref=e200]:
                  - generic [ref=e201]: EMPLOYEE MANAGEMENT
                  - generic [ref=e205]: "1"
                - generic [ref=e206]:
                  - generic [ref=e207]: DEPARTMENT MANAGEMENT
                  - generic [ref=e211]: "1"
                - generic [ref=e212]:
                  - generic [ref=e213]: ATTENDANCE TRACKING
                  - generic [ref=e217]: "1"
                - generic [ref=e218]:
                  - generic [ref=e219]: TIMESHEET MANAGEMENT
                  - generic [ref=e223]: "1"
                - generic [ref=e224]:
                  - generic [ref=e225]: SHIFT MANAGEMENT
                  - generic [ref=e229]: "1"
                - generic [ref=e230]:
                  - generic [ref=e231]: LEAVE MANAGEMENT
                  - generic [ref=e235]: "1"
                - generic [ref=e236]: + 7 additional features
            - generic [ref=e237]:
              - generic [ref=e238]: Version 1
              - generic [ref=e239]: Active
          - generic [ref=e240]:
            - generic [ref=e241]:
              - generic [ref=e242]:
                - generic [ref=e243]: PROFESSIONAL
                - generic [ref=e244]:
                  - button "Edit Plan" [ref=e245]
                  - button "Delete Plan" [ref=e248]
              - heading "Professional Tier" [level=3] [ref=e252]
              - paragraph [ref=e253]: Complete HRMS suite with Payroll, Performance Appraisals, Training, and Analytics
              - generic [ref=e254]:
                - generic [ref=e255]: $99.00
                - generic [ref=e256]: / USD month
              - generic [ref=e257]:
                - generic [ref=e258]: Features & Limits
                - generic [ref=e259]:
                  - generic [ref=e260]: ASSET MANAGEMENT
                  - generic [ref=e264]: "1"
                - generic [ref=e265]:
                  - generic [ref=e266]: ANALYTICS REPORTS
                  - generic [ref=e270]: "1"
                - generic [ref=e271]:
                  - generic [ref=e272]: AUDIT LOGS
                  - generic [ref=e276]: "1"
                - generic [ref=e277]:
                  - generic [ref=e278]: CUSTOM ROLES
                  - generic [ref=e282]: "1"
                - generic [ref=e283]:
                  - generic [ref=e284]: MAX EMPLOYEES
                  - generic [ref=e288]: "100"
                - generic [ref=e289]:
                  - generic [ref=e290]: STORAGE LIMIT GB
                  - generic [ref=e294]: "50"
                - generic [ref=e295]: + 12 additional features
            - generic [ref=e296]:
              - generic [ref=e297]: Version 1
              - generic [ref=e298]: Active
          - generic [ref=e299]:
            - generic [ref=e300]:
              - generic [ref=e301]:
                - generic [ref=e302]: PLAN001
                - generic [ref=e303]:
                  - button "Edit Plan" [ref=e304]
                  - button "Delete Plan" [ref=e307]
              - heading "PLAN001" [level=3] [ref=e311]
              - paragraph [ref=e312]: Core HR plan
              - generic [ref=e313]:
                - generic [ref=e314]: $100.00
                - generic [ref=e315]: / USD month
              - generic [ref=e316]:
                - generic [ref=e317]: Features & Limits
                - text: Default standard access
            - generic [ref=e318]:
              - generic [ref=e319]: Version 1
              - generic [ref=e320]: Active
          - generic [ref=e321]:
            - generic [ref=e322]:
              - generic [ref=e323]:
                - generic [ref=e324]: PLAN002
                - generic [ref=e325]:
                  - button "Edit Plan" [ref=e326]
                  - button "Delete Plan" [ref=e329]
              - heading "PLAN002" [level=3] [ref=e333]
              - paragraph [ref=e334]: Core HR plan
              - generic [ref=e335]:
                - generic [ref=e336]: $100.00
                - generic [ref=e337]: / USD month
              - generic [ref=e338]:
                - generic [ref=e339]: Features & Limits
                - text: Default standard access
            - generic [ref=e340]:
              - generic [ref=e341]: Version 1
              - generic [ref=e342]: Active
          - generic [ref=e343]:
            - generic [ref=e344]:
              - generic [ref=e345]:
                - generic [ref=e346]: ENTERPRISE
                - generic [ref=e347]:
                  - button "Edit Plan" [ref=e348]
                  - button "Delete Plan" [ref=e351]
              - heading "Enterprise Tier" [level=3] [ref=e355]
              - paragraph [ref=e356]: Uncapped enterprise edition with ATS Recruitment, Grievances, Exits, API & SSO
              - generic [ref=e357]:
                - generic [ref=e358]: $299.00
                - generic [ref=e359]: / USD month
              - generic [ref=e360]:
                - generic [ref=e361]: Features & Limits
                - generic [ref=e362]:
                  - generic [ref=e363]: SHIFT MANAGEMENT
                  - generic [ref=e367]: "1"
                - generic [ref=e368]:
                  - generic [ref=e369]: LEAVE MANAGEMENT
                  - generic [ref=e373]: "1"
                - generic [ref=e374]:
                  - generic [ref=e375]: PAYROLL MANAGEMENT
                  - generic [ref=e379]: "1"
                - generic [ref=e380]:
                  - generic [ref=e381]: RECRUITMENT MANAGEMENT
                  - generic [ref=e385]: "1"
                - generic [ref=e386]:
                  - generic [ref=e387]: PERFORMANCE MANAGEMENT
                  - generic [ref=e391]: "1"
                - generic [ref=e392]:
                  - generic [ref=e393]: TRAINING MANAGEMENT
                  - generic [ref=e397]: "1"
                - generic [ref=e398]: + 17 additional features
            - generic [ref=e399]:
              - generic [ref=e400]: Version 1
              - generic [ref=e401]: Active
        - generic [ref=e403]:
          - generic [ref=e404]:
            - heading "Edit Subscription Plan" [level=3] [ref=e405]
            - button [ref=e406]
          - generic [ref=e410]:
            - generic [ref=e411]:
              - generic [ref=e412]: Plan Code
              - textbox "e.g. ENTERPRISE_PLUS" [disabled] [ref=e413]: CXCDDCV
            - generic [ref=e414]:
              - generic [ref=e415]: Display Name
              - textbox "e.g. Enterprise Plus Tier" [ref=e416]: CXCDDCV
            - generic [ref=e417]:
              - generic [ref=e418]:
                - generic [ref=e419]: Monthly Price
                - spinbutton [ref=e420]: "0.00"
              - generic [ref=e421]:
                - generic [ref=e422]: Currency
                - textbox [ref=e423]: USD
            - generic [ref=e424]:
              - generic [ref=e425]: Description
              - textbox "Summary of modules and capabilities provided" [ref=e426]
            - generic [ref=e427]:
              - button "Cancel" [ref=e428]
              - button "Save Changes" [ref=e429] [cursor=pointer]
```

# Test source

```ts
  137 | Then('user enters the PayPal client ID {string}', async ({}, paypalclientid) => {
  138 |   await profilepage.paypalclientid.fill(paypalclientid);
  139 | });
  140 | 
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
> 237 |  await profilepage.subscriptionplancode.fill(subscriptionplancode);
      |                                         ^ TypeError: Cannot read properties of undefined (reading 'fill')
  238 | });
  239 | 
  240 | Then('user validates the subscription updated with editstatus {string}', async ({}, editstatus) => {
  241 |   await profilepage.savesystembutton.click();
  242 | });
```