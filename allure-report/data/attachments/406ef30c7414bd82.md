# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Profile.feature.spec.js >> HRMS super Admin panel profile management >> Verify Email configuration system >> Example #1
- Location: .features-gen\features\Profile.feature.spec.js:149:9

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Save SMTP Settings', exact: true })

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
          - heading "SMTP Configuration" [level=2] [ref=e122]
          - paragraph [ref=e123]: Configure email server for sending platform notifications
          - generic [ref=e124]:
            - generic [ref=e125]:
              - text: SMTP Host
              - textbox "SMTP Host" [ref=e126]: smtp.gmail.com
            - generic [ref=e127]:
              - text: SMTP Port
              - spinbutton "SMTP Port" [ref=e128]: "587"
            - generic [ref=e129]:
              - text: User Name
              - textbox "User Name" [ref=e130]: support@hrmstech.com
            - generic [ref=e131]:
              - text: Password
              - textbox "Password" [ref=e132]: Test@123
              - button [ref=e133]
            - generic [ref=e137]:
              - text: From Email
              - textbox "From Email" [ref=e138]: noreply@hrmstech.com
            - generic [ref=e139]:
              - text: From Name
              - textbox "From Name" [active] [ref=e140]: HRMS
          - generic [ref=e141]:
            - button [ref=e142] [cursor=pointer]:
              - img "save" [ref=e143]
              - text: Save SMTP Settings
            - button [ref=e144] [cursor=pointer]:
              - img "send" [ref=e145]
              - text: Send Test Email
```

# Test source

```ts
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
  206 | Then('user changes Maintenance Mode to  enable', async ({}) => {
  207 |   await profilepage.maintenancetogglebutton.click();
  208 | });
  209 | 
  210 | Then('user changes Allow New Registrations to enabled', async ({}) => {
  211 |   await profilepage.allownewregistrationtogglebutton.click();
  212 | });
  213 | 
  214 | Then('user changes Public API Access to enabled', async ({}) => {
  215 |   await profilepage.publicapiaccessToggle.click();
  216 | });
  217 | 
  218 | Then('user changes Email Notifications to  enabled', async ({}) => {
  219 |    await profilepage.emailnotificationtogglebutton.click();
  220 | });
  221 | 
  222 | Then('user changes SMS Notifications to enabled', async ({}) => {
  223 |    await profilepage.smsnotificationtogglebutton.click();
  224 | });
  225 | 
  226 | Then('user changes Enforce 2FA to enabled', async ({}) => {
  227 |    await profilepage.enforce2fatogglebutton.click();
  228 | });
  229 | 
  230 | 
  231 | When('user enters the subscription plancode  {string}', async ({}, subscriptionplancode) => {
  232 |  await profilepage.subscriptionplancode.fill(subscriptionplancode);
  233 | });
  234 | 
  235 | Then('user validates the subscription updated with editstatus {string}', async ({}, editstatus) => {
  236 |   await profilepage.savesystembutton.click();
  237 | });
  238 | 
  239 | When('user selects Email SMTP tab', async ({}) => {
  240 |   await profilepage.verifyemailbutton();
  241 | });
  242 | 
  243 | When('user enters SMTP host {string}', async ({}, host) => {
  244 |   await profilepage.smtphost.fill(host);
  245 | });
  246 | 
  247 | When('user enters SMTP port {string}', async ({}, port) => {
  248 |   await profilepage.smtpport.fill(port);
  249 | });
  250 | 
  251 | When('user enters SMTP username {string}', async ({}, username) => {
  252 |   await profilepage.smtpusername.fill(username);
  253 | });
  254 | 
  255 | When('user enters SMTP password {string}', async ({}, password) => {
  256 |   await profilepage.smtppassword.fill(password);
  257 | });
  258 | 
  259 | When('user enters From Email {string}', async ({}, fromemail) => {
  260 |   await profilepage.fromemail.fill(fromemail);
  261 | });
  262 | 
  263 | When('user enters From Name {string}', async ({}, fromname) => {
  264 |   await profilepage.fromname.fill(fromname);
  265 | });
  266 | 
  267 | When('user clicks on Save SMTP Settings button', async ({}) => {
> 268 |   await profilepage.savesmtpsettingsbutton.click();
      |                                            ^ Error: locator.click: Test timeout of 60000ms exceeded.
  269 | });
```