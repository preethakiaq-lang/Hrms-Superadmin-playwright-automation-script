# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Profile.feature.spec.js >> HRMS super Admin panel profile management >> Verify and update Payment Configuration >> Example #1
- Location: .features-gen\features\Profile.feature.spec.js:78:9

# Error details

```
TypeError: profilepage.verifypaymentbutton is not a function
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
          - button "S superadmin@hrms.com Root Administrator" [active] [ref=e26] [cursor=pointer]:
            - generic [ref=e27]: S
            - generic [ref=e28]:
              - generic [ref=e29]: superadmin@hrms.com
              - generic [ref=e30]: Root Administrator
          - generic [ref=e33]:
            - generic [ref=e34]:
              - generic [ref=e35]: superadmin@hrms.com
              - generic [ref=e36]: Session Active (Full Access)
            - generic [ref=e37]:
              - button "Platform Directory" [ref=e38] [cursor=pointer]
              - button "System Settings" [ref=e42] [cursor=pointer]
            - button "Sign Out of Platform" [ref=e47] [cursor=pointer]
    - generic [ref=e51]:
      - complementary [ref=e53]:
        - generic [ref=e54]:
          - generic [ref=e60]:
            - generic [ref=e61]: Super Admin
            - generic [ref=e62]: Platform Console
          - textbox "Search navigation..." [ref=e68]
        - generic [ref=e69]:
          - link "Global Dashboard" [ref=e70] [cursor=pointer]:
            - /url: /dashboard
          - link "Tenant Management" [ref=e77] [cursor=pointer]:
            - /url: /tenant
          - button "Users & Roles" [ref=e84] [cursor=pointer]
          - link "Subscription & Billing" [ref=e94] [cursor=pointer]:
            - /url: /subscription_billing
          - link "Notification Templates" [ref=e100] [cursor=pointer]:
            - /url: /notification_templates
          - link "Analytics & Reports" [ref=e105] [cursor=pointer]:
            - /url: /analytics_reports
          - link "Support & Feedback" [ref=e109] [cursor=pointer]:
            - /url: /support_feedback
        - generic [ref=e115]:
          - generic [ref=e116]: Services Online
          - generic [ref=e119]: 13/13
      - generic [ref=e122]:
        - generic [ref=e123]:
          - generic [ref=e124]:
            - heading "Platform Operations Console" [level=1] [ref=e125]
            - paragraph [ref=e128]: Real-time multi-tenant infrastructure, revenue analytics, and microservices health
          - button "Refresh Telemetry" [ref=e129] [cursor=pointer]
        - generic [ref=e135]:
          - generic [ref=e136]:
            - generic [ref=e137]: Total Tenants
            - generic [ref=e144]:
              - generic [ref=e145]: "5"
              - generic [ref=e146]:
                - generic [ref=e147]: 2 Active
                - generic [ref=e151]: •
                - generic [ref=e152]: 0 Trial
          - generic [ref=e153]:
            - generic [ref=e154]: Monthly Revenue (MRR)
            - generic [ref=e159]:
              - generic [ref=e160]: $198
              - generic [ref=e161]: "Est. Annual: $2,376"
          - generic [ref=e162]:
            - generic [ref=e163]: Allocated Licenses
            - generic [ref=e171]:
              - generic [ref=e172]: "210"
              - generic [ref=e173]: Across 2 active organizations
          - generic [ref=e174]:
            - generic [ref=e175]: Database Strategy
            - generic [ref=e182]:
              - generic [ref=e183]: 4 Shared
              - generic [ref=e184]:
                - generic [ref=e185]: 1 Dedicated
                - generic [ref=e186]: • Supabase PostgreSQL 17
        - generic [ref=e187]:
          - generic [ref=e189]:
            - heading "Tenant Growth & Onboarding Trend" [level=2] [ref=e190]
            - generic [ref=e194]: Monthly Aggregation
          - generic [ref=e198]:
            - heading "Plan Distribution" [level=2] [ref=e199]
            - generic [ref=e204]: Tiers
        - generic [ref=e207]:
          - generic [ref=e208]:
            - generic [ref=e209]:
              - heading "Microservices & Infrastructure Telemetry" [level=2] [ref=e213]
              - generic [ref=e214]: HEALTHY
            - generic [ref=e215]:
              - generic [ref=e216]: Postgres (Supabase SSL)
              - generic [ref=e218]: Kafka Broker :9092
              - generic [ref=e220]: Redis Cache :6379
          - generic [ref=e222]:
            - generic [ref=e223]:
              - generic "API Gateway" [ref=e225]
              - generic [ref=e227]:
                - generic [ref=e228]: Port 3000
                - generic [ref=e229]: 12ms
            - generic [ref=e230]:
              - generic "Employee Service" [ref=e232]: Employee
              - generic [ref=e234]:
                - generic [ref=e235]: Port 3001
                - generic [ref=e236]: 14ms
            - generic [ref=e237]:
              - generic "Attendance Service" [ref=e239]: Attendance
              - generic [ref=e241]:
                - generic [ref=e242]: Port 3002
                - generic [ref=e243]: 14ms
            - generic [ref=e244]:
              - generic "Auth Service" [ref=e246]: Auth
              - generic [ref=e248]:
                - generic [ref=e249]: Port 3003
                - generic [ref=e250]: 13ms
            - generic [ref=e251]:
              - generic "Leave Service" [ref=e253]: Leave
              - generic [ref=e255]:
                - generic [ref=e256]: Port 3004
                - generic [ref=e257]: 15ms
            - generic [ref=e258]:
              - generic "Payroll Service" [ref=e260]: Payroll
              - generic [ref=e262]:
                - generic [ref=e263]: Port 3005
                - generic [ref=e264]: 15ms
            - generic [ref=e265]:
              - generic "Recruitment Service" [ref=e267]: Recruitment
              - generic [ref=e269]:
                - generic [ref=e270]: Port 3006
                - generic [ref=e271]: 14ms
            - generic [ref=e272]:
              - generic "Notification Service" [ref=e274]: Notification
              - generic [ref=e276]:
                - generic [ref=e277]: Port 3008
                - generic [ref=e278]: 17ms
            - generic [ref=e279]:
              - generic "Shift Service" [ref=e281]: Shift
              - generic [ref=e283]:
                - generic [ref=e284]: Port 3009
                - generic [ref=e285]: 17ms
            - generic [ref=e286]:
              - generic "Tenant Service" [ref=e288]: Tenant
              - generic [ref=e290]:
                - generic [ref=e291]: Port 3010
                - generic [ref=e292]: 20ms
            - generic [ref=e293]:
              - generic "Ticket Service" [ref=e295]: Ticket
              - generic [ref=e297]:
                - generic [ref=e298]: Port 3011
                - generic [ref=e299]: 17ms
            - generic [ref=e300]:
              - generic "Exit Service" [ref=e302]: Exit
              - generic [ref=e304]:
                - generic [ref=e305]: Port 3012
                - generic [ref=e306]: 15ms
            - generic [ref=e307]:
              - generic "Asset Service" [ref=e309]: Asset
              - generic [ref=e311]:
                - generic [ref=e312]: Port 3013
                - generic [ref=e313]: 15ms
```

# Test source

```ts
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
  69  |  await profilepage.dateformat.selectOption(dateformat);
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
  90  |     await profilepage.smsprovider.selectOption(smsprovider);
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
> 115 |    await profilepage.verifypaymentbutton();
      |                      ^ TypeError: profilepage.verifypaymentbutton is not a function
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
```