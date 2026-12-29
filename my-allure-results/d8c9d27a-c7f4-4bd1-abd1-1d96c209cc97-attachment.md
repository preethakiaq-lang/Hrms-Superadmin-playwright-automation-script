# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Profile.feature.spec.js >> HRMS super Admin panel profile management >> Verify and update Storage Configuration >> Example #2
- Location: .features-gen\features\Profile.feature.spec.js:120:9

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.fill: Test timeout of 60000ms exceeded.
Call log:
  - waiting for getByRole('textbox', { name: 'Bucket Name', exact: true })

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
          - heading "Storage Configuration" [level=2] [ref=e122]
          - paragraph [ref=e123]: Configure cloud storage for files and documents
          - generic [ref=e124]:
            - generic [ref=e125]:
              - generic [ref=e126]: Storage Provider
              - textbox "AWS S3" [active] [ref=e127]
            - generic [ref=e128]:
              - generic [ref=e129]: Bucket Name
              - textbox "hrmstech-hrms-storage" [ref=e130]
            - generic [ref=e131]:
              - generic [ref=e132]: Region
              - textbox "us-east-1" [ref=e133]
            - generic [ref=e134]:
              - generic [ref=e135]: CDN URL
              - textbox "https://cdn.hrmstech.com" [ref=e136]
            - generic [ref=e137]:
              - generic [ref=e138]: Access Key ID
              - textbox "AKIA......................." [ref=e139]
            - generic [ref=e140]:
              - generic [ref=e141]: Secret Access Key
              - textbox "..............................." [ref=e142]
            - generic [ref=e143]:
              - generic [ref=e144]: Max File Size
              - textbox "50MB" [ref=e145]
            - generic [ref=e146]:
              - generic [ref=e147]: Allowed File Types
              - textbox "pdf, doc, docx, xls, xlsx, jpg, png" [ref=e148]
          - generic [ref=e149]:
            - button "Save Storage Settings" [ref=e150] [cursor=pointer]
            - button "Test Connection" [ref=e155] [cursor=pointer]
```

# Test source

```ts
  40  | });
  41  | 
  42  | Then('user validates the system settings page content', async ({}) => {
  43  |   await expect(profilepage.systemsettingsheading).toBeVisible();
  44  |   const pageContent = await profilepage.systemsettingsheading.textContent();
  45  |   console.log("System Settings Page Content:", pageContent);
  46  | });
  47  | 
  48  | When('user selects the Platform tab', async ({}) => {
  49  |  await profilepage.verifyplatformbutton();
  50  | });
  51  | 
  52  | Then('user enters the platform name {string}', async ({}, platformname) => {
  53  |   await profilepage.platformname.fill(platformname);
  54  | });
  55  | 
  56  | Then('user enters the platform URL {string}', async ({}, platformurl) => {
  57  |   await profilepage.platformurl.fill(platformurl);
  58  | });
  59  | 
  60  | Then('user enters the support email {string}', async ({}, supportemail) => {
  61  |   await profilepage.supportemail.fill(supportemail);
  62  | });
  63  | 
  64  | Then('user selects the time zone {string}', async ({}, timezone) => {
  65  |   await profilepage.timezone.selectOption(timezone);
  66  | });
  67  | 
  68  | Then('user selects the date format {string}', async ({}, dateformat) => {
  69  |  await profilepage.dateformat.fill(dateformat);
  70  | });
  71  | Then('user selects the default language {string}', async ({}, defaultlanguage) => {
  72  |  await profilepage.defaultlanguage.selectOption(defaultlanguage);
  73  | });
  74  | 
  75  | When('user clicks the Save Platform Settings button', async ({}) => {
  76  |   await profilepage.savebuttonplatform.click();
  77  | });
  78  | 
  79  | Then('user validates platform settings {string}', async ({}, platformsettingsmessage) => {
  80  |  await expect(profilepage.platformsettingsmessage).toBeVisible();
  81  |  const validationmessage = await profilepage.platformsettingsmessage.textContent();
  82  |  console.log("Validation Message:", validationmessage);
  83  | });
  84  | 
  85  | When('user selects the SMS tab', async ({}) => {
  86  |   await profilepage.verifysmsbutton();
  87  | });
  88  | 
  89  | Then('user selects the SMS provider {string}', async ({}, smsprovider) => {
  90  |     await profilepage.smsprovider.fill(smsprovider);
  91  | });
  92  | 
  93  | Then('user enters the sender phone number {string}', async ({}, senderphonenumber) => {
  94  |  await profilepage.senderphonenumber.fill(senderphonenumber);
  95  | });
  96  | Then('user enters the account SID {string}', async ({}, accountsid) => {
  97  |   await profilepage.accountsid.fill(accountsid);
  98  | });
  99  | 
  100 | Then('user enters the auth token {string}', async ({}, authtoken) => {
  101 |   await profilepage.authtoken.fill(authtoken);
  102 | });
  103 | 
  104 | Then('user changes SMS notifications to {string}', async ({}, smstoggle) => {
  105 |  //if (smstoggle === "enabled") {
  106 |  //  await profilepage.smstogglebutton.check();
  107 |  //} else {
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
> 140 | 
      |                                ^ Error: locator.fill: Test timeout of 60000ms exceeded.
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
  208 |   await profilepage.maintenancetogglebutton.click();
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
```