# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Profile.feature.spec.js >> HRMS super Admin panel profile management >> Verify and update Platform Configuration >> Example #2
- Location: .features-gen\features\Profile.feature.spec.js:36:9

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Platform', exact: true })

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
                - generic [ref=e229]: 11ms
            - generic [ref=e230]:
              - generic "Employee Service" [ref=e232]: Employee
              - generic [ref=e234]:
                - generic [ref=e235]: Port 3001
                - generic [ref=e236]: 11ms
            - generic [ref=e237]:
              - generic "Attendance Service" [ref=e239]: Attendance
              - generic [ref=e241]:
                - generic [ref=e242]: Port 3002
                - generic [ref=e243]: 19ms
            - generic [ref=e244]:
              - generic "Auth Service" [ref=e246]: Auth
              - generic [ref=e248]:
                - generic [ref=e249]: Port 3003
                - generic [ref=e250]: 11ms
            - generic [ref=e251]:
              - generic "Leave Service" [ref=e253]: Leave
              - generic [ref=e255]:
                - generic [ref=e256]: Port 3004
                - generic [ref=e257]: 19ms
            - generic [ref=e258]:
              - generic "Payroll Service" [ref=e260]: Payroll
              - generic [ref=e262]:
                - generic [ref=e263]: Port 3005
                - generic [ref=e264]: 19ms
            - generic [ref=e265]:
              - generic "Recruitment Service" [ref=e267]: Recruitment
              - generic [ref=e269]:
                - generic [ref=e270]: Port 3006
                - generic [ref=e271]: 18ms
            - generic [ref=e272]:
              - generic "Notification Service" [ref=e274]: Notification
              - generic [ref=e276]:
                - generic [ref=e277]: Port 3008
                - generic [ref=e278]: 18ms
            - generic [ref=e279]:
              - generic "Shift Service" [ref=e281]: Shift
              - generic [ref=e283]:
                - generic [ref=e284]: Port 3009
                - generic [ref=e285]: 18ms
            - generic [ref=e286]:
              - generic "Tenant Service" [ref=e288]: Tenant
              - generic [ref=e290]:
                - generic [ref=e291]: Port 3010
                - generic [ref=e292]: 29ms
            - generic [ref=e293]:
              - generic "Ticket Service" [ref=e295]: Ticket
              - generic [ref=e297]:
                - generic [ref=e298]: Port 3011
                - generic [ref=e299]: 16ms
            - generic [ref=e300]:
              - generic "Exit Service" [ref=e302]: Exit
              - generic [ref=e304]:
                - generic [ref=e305]: Port 3012
                - generic [ref=e306]: 16ms
            - generic [ref=e307]:
              - generic "Asset Service" [ref=e309]: Asset
              - generic [ref=e311]:
                - generic [ref=e312]: Port 3013
                - generic [ref=e313]: 17ms
```

# Test source

```ts
  109 |         await this.smsprovider.clear()
  110 |         await this.smsprovider.fill(smsprovider)
  111 |     }   
  112 |     async verifysenderphonenumber(senderphonenumber){
  113 |         await this.senderphonenumber.clear()
  114 |         await this.senderphonenumber.fill(senderphonenumber)
  115 |     }
  116 |     async verifyaccountSID(accountSID){
  117 |         await this.accountSID.clear()
  118 |         await this.accountSID.fill(accountSID)
  119 |     }
  120 |     async verifyauthToken(authToken){
  121 |         await this.authToken.clear()
  122 |         await this.authToken.fill(authToken)
  123 |     }
  124 |     async clicksmstogglebutton(){
  125 |         await this.smstogglebutton.click()
  126 |     }
  127 |     async clicksavesmsbutton(){
  128 |         await this.savesmsbutton.click()
  129 |     }
  130 |     async clickpaymentgatewaybutton(){
  131 |         await this.paymentgatewaybutton.click()
  132 |     }
  133 |     async verifypublishkey(publishkey){
  134 |         await this.publishkey.clear()
  135 |         await this.publishkey.fill(publishkey)
  136 |     }
  137 |     async verifysecretkey(secretkey){
  138 |         await this.secretkey.clear()
  139 |         await this.secretkey.fill(secretkey)
  140 |     }
  141 |     async verifyrazpeykey(razpeykey){
  142 |         await this.razpeykey.clear()
  143 |         await this.razpeykey.fill(razpeykey)
  144 |     }
  145 |     async verifyrazpeysecret(razpeysecret){
  146 |         await this.razpeysecret.clear()
  147 |         await this.razpeysecret.fill(razpeysecret)
  148 |     }
  149 |     async verifywebhooksecret(webhooksecret){
  150 |         await this.webhooksecret.clear()
  151 |         await this.webhooksecret.fill(webhooksecret)
  152 |     }
  153 |     async verifyclientid(clientid){
  154 |         await this.clientid.clear()
  155 |         await this.clientid.fill(clientid)
  156 |     }
  157 |     async verifyclientsecret(clientsecret){
  158 |         await this.clientsecret.clear()
  159 |         await this.clientsecret.fill(clientsecret)
  160 |     }
  161 |     async clicksavepaymentgatewaybutton(){
  162 |         await this.savepaymentgatewaybutton.click()
  163 |     }
  164 | async clickstoragebutton(){
  165 |     await this.storage.click()
  166 | }
  167 | async verifystorageprovider(storageprovider){
  168 |     await this.storageprovider.clear()
  169 |     await this.storageprovider.fill(storageprovider)
  170 | }
  171 | async verifybucketname(bucketname){
  172 |     await this.bucketname.clear()
  173 |     await this.bucketname.fill(bucketname)
  174 | }
  175 | async verifyregion(region){
  176 |     await this.region.clear()
  177 |     await this.region.fill(region)
  178 | }
  179 | async verifyCDNurl(CDNurl){
  180 |     await this.CDNurl.clear()
  181 |     await this.CDNurl.fill(CDNurl)
  182 | }
  183 | async verifyaccesskey(accesskey){
  184 |     await this.accesskey.clear()
  185 |     await this.accesskey.fill(accesskey)
  186 | }
  187 | async verifysecretkey(secretkey){
  188 |     await this.secretkey.clear()
  189 |     await this.secretkey.fill(secretkey)
  190 | }
  191 | async verifymaxfileuploadsize(maxfileuploadsize){
  192 |     await this.maxfileuploadsize.clear()
  193 |     await this.maxfileuploadsize.fill(maxfileuploadsize)
  194 | }
  195 | async verifyallowedfiletypes(allowedfiletypes){
  196 |     await this.allowedfiletypes.clear()
  197 |     await this.allowedfiletypes.fill(allowedfiletypes)
  198 | }
  199 | async clicksavebuttonstorage(){
  200 |     await this.savebuttonstorage.click()
  201 | }
  202 |     async verifypagedirectoriesbutton(){
  203 |         await this.platformdirectories.click()
  204 |     }
  205 |     async verifysystemsettingsbutton(){
  206 |         await this.systemsetting.click()
  207 |     }
  208 |     async verifyplatformbutton(){
> 209 |         await this.page.getByRole("button", { name: "Platform", exact: true }).click()
      |                                                                                ^ Error: locator.click: Test timeout of 30000ms exceeded.
  210 |     }
  211 | }
```