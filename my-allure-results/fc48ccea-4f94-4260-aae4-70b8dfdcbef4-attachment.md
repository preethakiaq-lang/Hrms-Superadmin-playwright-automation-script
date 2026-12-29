# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Profile.feature.spec.js >> HRMS super Admin panel profile management >> Verify and update SMS Configuration >> Example #2
- Location: .features-gen\features\Profile.feature.spec.js:61:9

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('checkbox', { name: 'Enable SMS Notifications', exact: true })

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
          - heading "SMS Configuration" [level=2] [ref=e122]
          - paragraph [ref=e123]: Configure SMS gateway for sending notifications
          - generic [ref=e124]:
            - generic [ref=e125]:
              - text: SMS Provider
              - textbox "SMS Provider" [ref=e126]: Twilio
            - generic [ref=e127]:
              - text: Sender Phone Number
              - textbox "Sender Phone Number" [ref=e128]: "9876543456"
            - generic [ref=e129]:
              - text: Account SID
              - textbox "Account SID" [ref=e130]:
                - /placeholder: AC................................
                - text: TEST_ACCOUNT_SID
            - generic [ref=e131]:
              - text: Auth Token
              - textbox "Auth Token" [active] [ref=e132]:
                - /placeholder: "********"
                - text: TEST_AUTH_TOKEN
          - generic [ref=e133]:
            - generic [ref=e134]:
              - heading "Enable SMS Notifications" [level=3] [ref=e135]
              - paragraph [ref=e136]: Allow system to send SMS messages
            - checkbox [checked] [ref=e138]
          - generic [ref=e141]:
            - button "Save SMS Settings" [ref=e142] [cursor=pointer]
            - button "Send Test Email" [ref=e147] [cursor=pointer]
```

# Test source

```ts
  5   | 
  6   | /** @type {Profilepage} */
  7   | let profilepage;
  8   | 
  9   | Before(async ({ page }) => {
  10  |   profilepage = new Profilepage(page);
  11  | });
  12  | 
  13  | 
  14  | 
  15  | When('user navigates to profile page', async ({}) => {
  16  |  await profilepage.verifyprofilebutton();
  17  | });
  18  | 
  19  | Then('user validates the profile page content', async ({}) => {
  20  |  await expect(profilepage.profileheading).toBeVisible();
  21  |  const pageContent = await profilepage.profileheading.textContent();
  22  |   console.log("Profile Page Content:", pageContent);
  23  | });
  24  | 
  25  | When('user clicks the page directories from navigation menu', async ({}) => {
  26  |  await profilepage.verifypagedirectoriesbutton();
  27  | });
  28  | 
  29  | Then('user validates the pagedirectories  page opened', async ({}) => {
  30  |   await expect(profilepage.pagedirectoriesheading).toBeVisible();
  31  |   const pageContent = await profilepage.pagedirectoriesheading.textContent();
  32  |   console.log("Page Directories Page Content:", pageContent);
  33  | });
  34  | 
  35  | When('user opens system settings page from profile page', async ({}) => {
  36  |   await profilepage.verifysystemsettingsbutton();
  37  |   await expect(profilepage.systemsettingsheading).toBeVisible();
  38  |   const pageContent = await profilepage.systemsettingsheading.textContent();
  39  |   console.log("System Settings Page Content:", pageContent);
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
> 105 |  await profilepage.smstogglebutton.click();
      |                                    ^ Error: locator.click: Test timeout of 30000ms exceeded.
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
  200 |   await profilepage.verifysystembutton();
  201 | });
  202 | 
  203 | Then('user changes Maintenance Mode to {string}', async ({}, maintenancemode) => {
  204 |   await profilepage.maintenancetogglebutton.click();
  205 | });
```