# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Profile.feature.spec.js >> HRMS super Admin panel profile management >> Verify and update System Configuration >> Example #1
- Location: .features-gen\features\Profile.feature.spec.js:138:9

# Error details

```
TypeError: profilepage.verifysystembutton is not a function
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
          - button "System" [ref=e120] [cursor=pointer]
        - generic [ref=e121]:
          - heading "Platform Configuration" [level=2] [ref=e122]
          - paragraph [ref=e123]: General Platform Settings and Preferences
          - generic [ref=e124]:
            - generic [ref=e125]:
              - text: Platform Name
              - textbox "Platform Name" [ref=e126]: Enterprise HRMS Platform
            - generic [ref=e127]:
              - text: Platform URL
              - textbox "Platform URL" [ref=e128]: https://hrms.hrmstech.com
            - generic [ref=e129]:
              - text: Support Email
              - textbox "Support Email" [ref=e130]: support@hrmstech.com
            - generic [ref=e131]:
              - text: Time Zone
              - combobox "Time Zone" [ref=e132]:
                - option "UTC" [selected]
                - option "GMT"
                - option "EST"
                - option "CST"
                - option "IST"
            - generic [ref=e133]:
              - text: Date Format
              - textbox "Date Format" [ref=e134]: YYYY-MM-DD
            - generic [ref=e135]:
              - text: Default Language
              - combobox "Default Language" [ref=e136]:
                - option "English" [selected]
                - option "Spanish"
                - option "Arabic"
                - option "French"
          - button [ref=e137] [cursor=pointer]:
            - img "save" [ref=e138]
            - text: Save Platform Settings
```

# Test source

```ts
  100 | Then('user enters the auth token {string}', async ({}, authtoken) => {
  101 |   await profilepage.authtoken.fill(authtoken);
  102 | });
  103 | 
  104 | Then('user changes SMS notifications to {string}', async ({}, smstoggle) => {
  105 |  await profilepage.smstogglebutton.click();
  106 | });
  107 | 
  108 | When('user clicks the Save SMS Settings button', async ({}) => {
  109 |  await profilepage.savebuttonsms.click();
  110 | });
  111 | 
  112 | 
  113 | 
  114 | When('user selects the Payment tab', async ({}) => {
  115 |    await profilepage.verifypaymentbutton();
  116 | });
  117 | Then('user enters the Stripe publishable key {string}', async ({}, stripepublishablekey) => {
  118 |  await profilepage.stripepublishablekey.fill(stripepublishablekey);
  119 | });
  120 | 
  121 | Then('user enters the Stripe secret key {string}', async ({}, stripesecretkey) => {
  122 |   await profilepage.stripesecretkey.fill(stripesecretkey);
  123 | });
  124 | 
  125 | Then('user enters the Razorpay key ID {string}', async ({}, razorpaykeyid) => {
  126 |   await profilepage.razorpaykeyid.fill(razorpaykeyid);
  127 | });
  128 | 
  129 | Then('user enters the Razorpay key secret {string}', async ({}, razorpaykeysecret) => {
  130 |   await profilepage.razorpaykeysecret.fill(razorpaykeysecret);
  131 | });
  132 | 
  133 | Then('user enters the Razorpay webhook secret {string}', async ({}, razorpaywebhooksecret) => {
  134 |   await profilepage.razorpaywebhooksecret.fill(razorpaywebhooksecret);
  135 | });
  136 | 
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
> 200 |   await profilepage.verifysystembutton();
      |                     ^ TypeError: profilepage.verifysystembutton is not a function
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
  241 |   await profilepage.savesystembutton.click();
  242 | });
```