# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Profile.feature.spec.js >> HRMS super Admin panel profile management >> Verify Payment Branding configuration >> Example #1
- Location: .features-gen\features\Profile.feature.spec.js:165:9

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.fill: Test timeout of 60000ms exceeded.
Call log:
  - waiting for getByRole('textbox', { name: 'Primary Color', exact: true })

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
          - button "Branding" [active] [ref=e118] [cursor=pointer]
          - button "Storage" [ref=e119] [cursor=pointer]
          - button "System" [ref=e120] [cursor=pointer]
        - generic [ref=e121]:
          - heading "Payment Branding" [level=2] [ref=e122]
          - paragraph [ref=e123]: Customize platform appearance and branding
          - generic [ref=e124]:
            - generic [ref=e125]:
              - generic [ref=e126]: Primary Color
              - textbox [ref=e129]: "#2563EB"
            - generic [ref=e130]:
              - generic [ref=e131]: Secondary Color
              - textbox [ref=e134]: "#10B981"
            - generic [ref=e135]:
              - generic [ref=e136]: Accent Color
              - textbox [ref=e139]: "#F59E0B"
          - generic [ref=e140]:
            - generic [ref=e141]:
              - generic [ref=e142]: Platform Logo URL
              - generic [ref=e143]:
                - textbox [ref=e144]: https://cdn.hrmstech.com/logo.png
                - img [aria-hidden] [ref=e145] [cursor=pointer]
            - generic [ref=e148]:
              - generic [ref=e149]: Favicon URL
              - generic [ref=e150]:
                - textbox [ref=e151]: https://cdn.hrmstech.com/favicon.ico
                - img [aria-hidden] [ref=e152] [cursor=pointer]
            - generic [ref=e155]:
              - generic [ref=e156]: Login Banner URL
              - generic [ref=e157]:
                - textbox [ref=e158]: https://cdn.hrmstech.com/login.banner.jpg
                - img [aria-hidden] [ref=e159] [cursor=pointer]
          - button [ref=e162] [cursor=pointer]:
            - img "save" [ref=e163]
            - text: Save Branding Settings
```

# Test source

```ts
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
  268 |   await profilepage.savesmtpsettingsbutton.click();
  269 | });
  270 | When('user selects Branding tab', async ({}) => {
  271 |   await profilepage.brandingbutton.click();
  272 | });
  273 | 
  274 | When('user enters primary color {string}', async ({}, color) => {
> 275 |   await profilepage.primarycolor.fill(color);
      |                                  ^ Error: locator.fill: Test timeout of 60000ms exceeded.
  276 | });
  277 | 
  278 | When('user enters secondary color {string}', async ({}, color) => {
  279 |   await profilepage.secondarycolor.fill(color);
  280 | });
  281 | 
  282 | When('user enters accent color {string}', async ({}, color) => {
  283 |   await profilepage.accentcolor.fill(color);
  284 | });
  285 | 
  286 | When('user enters platform logo URL {string}', async ({}, url) => {
  287 |   await profilepage.platformlogourl.fill(url);
  288 | });
  289 | 
  290 | When('user enters favicon URL {string}', async ({}, url) => {
  291 |   await profilepage.faviconurl.fill(url);
  292 | });
  293 | 
  294 | When('user enters login banner URL {string}', async ({}, url) => {
  295 |   await profilepage.loginbannerurl.fill(url);
  296 | });
  297 | 
  298 | When('user clicks on Save Branding Settings button', async ({}) => {
  299 |   await profilepage.savebrandingsettingsbutton.click();
  300 | });
```