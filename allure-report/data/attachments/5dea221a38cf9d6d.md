# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Profile.feature.spec.js >> HRMS super Admin panel profile management >> Verify and update System Configuration >> Example #1
- Location: .features-gen\features\Profile.feature.spec.js:138:9

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for getByRole('checkbox').first()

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
      - generic [ref=e104]:
        - generic [ref=e105]:
          - generic [ref=e106]:
            - heading "System Settings & Configuration" [level=1] [ref=e107]
            - paragraph [ref=e108]: Platform–wide system parameters and integrations
          - button "Reset to Defaults" [ref=e109] [cursor=pointer]
        - generic [ref=e113]:
          - button "Platform" [ref=e114] [cursor=pointer]
          - button "Email (SMTP)" [ref=e115] [cursor=pointer]
          - button "SMS" [ref=e116] [cursor=pointer]
          - button "Payment" [ref=e117] [cursor=pointer]
          - button "Branding" [ref=e118] [cursor=pointer]
          - button "Storage" [ref=e119] [cursor=pointer]
          - button "System" [active] [ref=e120] [cursor=pointer]
        - generic [ref=e121]:
          - generic [ref=e122]:
            - heading "System Toggles" [level=2] [ref=e123]
            - paragraph [ref=e124]: Enable or Disable System Features
            - generic [ref=e125]:
              - generic [ref=e126]:
                - generic [ref=e127]:
                  - img "Maintenance Mode" [ref=e129]
                  - generic [ref=e130]:
                    - paragraph [ref=e131]: Maintenance Mode
                    - paragraph [ref=e132]: Put the platform in maintenance mode (only Super Admins can access)
                - button [ref=e133]
              - generic [ref=e135]:
                - generic [ref=e136]:
                  - img "Allow New Registrations" [ref=e138]
                  - generic [ref=e139]:
                    - paragraph [ref=e140]: Allow New Registrations
                    - paragraph [ref=e141]: Allow new organizations to register on the platform
                - button [ref=e142]
              - generic [ref=e144]:
                - generic [ref=e145]:
                  - img "Public API Access" [ref=e147]
                  - generic [ref=e148]:
                    - paragraph [ref=e149]: Public API Access
                    - paragraph [ref=e150]: Enable public API access for integrations
                - button [ref=e151]
              - generic [ref=e153]:
                - generic [ref=e154]:
                  - img "Email Notifications" [ref=e156]
                  - generic [ref=e157]:
                    - paragraph [ref=e158]: Email Notifications
                    - paragraph [ref=e159]: Send system-wide email notifications
                - button [ref=e160]
              - generic [ref=e162]:
                - generic [ref=e163]:
                  - img "SMS Notifications" [ref=e165]
                  - generic [ref=e166]:
                    - paragraph [ref=e167]: SMS Notifications
                    - paragraph [ref=e168]: Send SMS notifications (charges apply)
                - button [ref=e169]
              - generic [ref=e171]:
                - generic [ref=e172]:
                  - img "Enforce 2FA" [ref=e174]
                  - generic [ref=e175]:
                    - paragraph [ref=e176]: Enforce 2FA
                    - paragraph [ref=e177]: Require two-factor authentication for all Super Admins
                - button [ref=e178]
              - generic [ref=e180]:
                - generic [ref=e181]:
                  - img "Audit Logging" [ref=e183]
                  - generic [ref=e184]:
                    - paragraph [ref=e185]: Audit Logging
                    - paragraph [ref=e186]: Record all system activities for compliance
                - button [ref=e187]
              - generic [ref=e189]:
                - generic [ref=e190]:
                  - img "Automated Backups" [ref=e192]
                  - generic [ref=e193]:
                    - paragraph [ref=e194]: Automated Backups
                    - paragraph [ref=e195]: Run scheduled backups automatically
                - button [ref=e196]
          - generic [ref=e198]:
            - heading "Performance & Optimization" [level=3] [ref=e199]
            - paragraph [ref=e200]: System performance and caching settings
            - generic [ref=e201]:
              - generic [ref=e202]:
                - generic [ref=e203]:
                  - paragraph [ref=e204]: Enable Caching
                  - paragraph [ref=e205]: Use Redis caching for better performance
                - button [ref=e206]
              - generic [ref=e208]:
                - generic [ref=e209]:
                  - paragraph [ref=e210]: Debug Mode
                  - paragraph [ref=e211]: Enable detailed error logging
                - button [ref=e212]
            - generic [ref=e214]:
              - generic [ref=e215]:
                - text: Cache Duration
                - generic [ref=e216]: 60 Min
              - generic [ref=e217]:
                - text: Session Timeout
                - generic [ref=e218]: 30 Min
              - generic [ref=e219]:
                - text: Max Concurrent Users
                - generic [ref=e220]: "5000"
              - generic [ref=e221]:
                - text: API Rate Limit
                - generic [ref=e222]: 1000 Requests/hr
          - generic [ref=e223]:
            - heading "Third-Party Integrations" [level=3] [ref=e224]
            - paragraph [ref=e225]: Manage external services integrations
            - generic [ref=e226]:
              - generic [ref=e227]:
                - generic [ref=e228]:
                  - img "Slack" [ref=e230]
                  - generic [ref=e232]:
                    - paragraph [ref=e233]: Slack
                    - generic [ref=e234]: Connected
                - generic [ref=e235]:
                  - button [ref=e236]
                  - button [ref=e240]
              - generic [ref=e242]:
                - generic [ref=e243]:
                  - img "Microsoft Teams" [ref=e245]
                  - generic [ref=e247]:
                    - paragraph [ref=e248]: Microsoft Teams
                    - generic [ref=e249]: Disconnected
                - generic [ref=e250]:
                  - button [ref=e251]
                  - button [ref=e255]
              - generic [ref=e257]:
                - generic [ref=e258]:
                  - img "Google Workspace" [ref=e260]
                  - generic [ref=e262]:
                    - paragraph [ref=e263]: Google Workspace
                    - generic [ref=e264]: Connected
                - generic [ref=e265]:
                  - button [ref=e266]
                  - button [ref=e270]
              - generic [ref=e272]:
                - generic [ref=e273]:
                  - img "Salesforce" [ref=e275]
                  - generic [ref=e277]:
                    - paragraph [ref=e278]: Salesforce
                    - generic [ref=e279]: Disconnected
                - generic [ref=e280]:
                  - button [ref=e281]
                  - button [ref=e285]
```

# Test source

```ts
  108 |  //  await profilepage.smstogglebutton.uncheck();
  109 |  //}
  110 | });
  111 | 
  112 | When('user clicks the Save SMS Settings button', async ({}) => {
  113 |  await profilepage.savebuttonsms.click();
  114 | });
  115 | 
  116 | 
  117 | 
  118 | When('user selects the Payment tab', async ({}) => {
  119 |    await profilepage.verifypaymentbutton();
  120 | });
  121 | Then('user enters the Stripe publishable key {string}', async ({}, stripepublishablekey) => {
  122 |  await profilepage.stripepublishablekey.fill(stripepublishablekey);
  123 | });
  124 | 
  125 | Then('user enters the Stripe secret key {string}', async ({}, stripesecretkey) => {
  126 |   await profilepage.stripesecretkey.fill(stripesecretkey);
  127 | });
  128 | 
  129 | Then('user enters the Razorpay key ID {string}', async ({}, razorpaykeyid) => {
  130 |   await profilepage.razorpaykeyid.fill(razorpaykeyid);
  131 | });
  132 | 
  133 | Then('user enters the Razorpay key secret {string}', async ({}, razorpaykeysecret) => {
  134 |   await profilepage.razorpaykeysecret.fill(razorpaykeysecret);
  135 | });
  136 | 
  137 | Then('user enters the Razorpay webhook secret {string}', async ({}, razorpaywebhooksecret) => {
  138 |   await profilepage.razorpaywebhooksecret.fill(razorpaywebhooksecret);
  139 | });
  140 | 
  141 | Then('user enters the PayPal client ID {string}', async ({}, paypalclientid) => {
  142 |   await profilepage.paypalclientid.fill(paypalclientid);
  143 | });
  144 | 
  145 | Then('user enters the PayPal client secret {string}', async ({}, paypalclientsecret) => {
  146 |   await profilepage.paypalclientsecret.fill(paypalclientsecret);
  147 | });
  148 | 
  149 | When('user clicks the Save Payment Settings button', async ({}) => {
  150 |   await profilepage.savebuttonpayment.click();
  151 | });
  152 | 
  153 | Then('user validates payment settings {string}', async ({}, paymentsettingsmessage) => {
  154 |  await expect(profilepage.paymentsettingsmessage).toBeVisible();
  155 |  const validationmessage = await profilepage.paymentsettingsmessage.textContent();
  156 |  console.log("Validation Message:", validationmessage);
  157 | });
  158 | 
  159 | When('user selects the Storage tab', async ({}) => {
  160 |  await profilepage.verifystoragebutton();   
  161 | });
  162 | 
  163 | Then('user selects the storage provider {string}', async ({}, storageprovider) => {
  164 |   await profilepage.storageprovider.fill(storageprovider);
  165 | });
  166 | 
  167 | Then('user enters the bucket name {string}', async ({}, bucketname) => {
  168 |   await profilepage.bucketname.fill(bucketname);
  169 | });
  170 | 
  171 | 
  172 | 
  173 | Then('user enters the region {string}', async ({}, region) => {
  174 |   await profilepage.region.fill(region);
  175 | });
  176 | 
  177 | Then('user enters the CDN URL {string}', async ({}, cdnurl) => {
  178 |   await profilepage.cdnurl.fill(cdnurl);
  179 | });
  180 | 
  181 | Then('user enters the access key ID {string}', async ({}, accesskeyid) => {
  182 |   await profilepage.accesskeyid.fill(accesskeyid);
  183 | });
  184 | 
  185 | Then('user enters the secret access key {string}', async ({}, secretaccesskey) => {
  186 |   await profilepage.secretaccesskey.fill(secretaccesskey);
  187 | });
  188 | 
  189 | Then('user enters the maximum file size {string}', async ({}, maxfilesize) => {
  190 |   await profilepage.maxfilesize.fill(maxfilesize);
  191 | });
  192 | 
  193 | Then('user enters the allowed file types {string}', async ({}, allowedfiletypes) => {
  194 |   await profilepage.allowedfiletypes.fill(allowedfiletypes);
  195 | });
  196 | 
  197 | When('user clicks the Save Storage Settings button', async ({}) => {
  198 |   await profilepage.savebuttonstorage.click();
  199 | });
  200 | 
  201 | 
  202 | 
  203 | When('user selects the System tab', async ({}) => {
  204 |   await profilepage.verifysystembutton();
  205 | });
  206 | 
  207 | Then('user changes Maintenance Mode to {string}', async ({}, maintenancemode) => {
> 208 |   await profilepage.maintenancetogglebutton.click();
      |                                             ^ Error: locator.click: Test timeout of 60000ms exceeded.
  209 | });
  210 | 
  211 | Then('user changes Allow New Registrations to {string}', async ({}, allownewregistrations) => {
  212 |   await profilepage.allownewregistrationtogglebutton.click();
  213 | });
  214 | 
  215 | Then('user changes Public API Access to {string}', async ({}, publicapiaccess) => {
  216 |   await profilepage.publicapiaccessToggle.click();
  217 | });
  218 | 
  219 | Then('user changes Email Notifications to {string}', async ({}, emailnotifications) => {
  220 |   await profilepage.emailnotificationtogglebutton.click();
  221 | });
  222 | 
  223 | Then('user changes SMS Notifications to {string}', async ({}, smsnotifications) => {
  224 |   await profilepage.smsnotificationtogglebutton.click();
  225 | });
  226 | 
  227 | Then('user changes Enforce 2FA to {string}', async ({}, enforce2fa) => {
  228 |  await profilepage.enforce2fatogglebutton.click();
  229 | });
  230 | 
  231 | Then('user validates all system toggle states', async ({}) => {
  232 |  await expect(profilepage.maintenancetogglebutton).toBeVisible();
  233 |  await expect(profilepage.allownewregistrationtogglebutton).toBeVisible();
  234 |  await expect(profilepage.publicapiaccessToggle).toBeVisible();
  235 |  await expect(profilepage.emailnotificationtogglebutton).toBeVisible();
  236 |  await expect(profilepage.smsnotificationtogglebutton).toBeVisible();
  237 |  await expect(profilepage.enforce2fatogglebutton).toBeVisible();
  238 | });
  239 | 
  240 | When('user enters the subscription plancode  {string}', async ({}, subscriptionplancode) => {
  241 |  await profilepage.subscriptionplancode.fill(subscriptionplancode);
  242 | });
  243 | 
  244 | Then('user validates the subscription updated with editstatus {string}', async ({}, editstatus) => {
  245 |   await profilepage.savesystembutton.click();
  246 | });
```