# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Profile.feature.spec.js >> HRMS super Admin panel profile management >> Verify and update SMS Configuration >> Example #1
- Location: .features-gen\features\Profile.feature.spec.js:50:9

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('button', { name: /superadmin@hrms\.com/i })

```

# Test source

```ts
  1   | import {expect} from '@playwright/test'
  2   | import { off } from 'node:cluster';
  3   | 
  4   | export class Profilepage{
  5   |     constructor(page) {
  6   |         this.page=page;
  7   |         this.profilebutton = page.getByRole("button", { name: /superadmin@hrms\.com/i })
  8   |         this.profileheading=page.getByText("Session Active (Full Access)", { exact: true })
  9   |         this.profilemenu=page.getByText("Session Active (Full Access)", { exact: true })
  10  |         this.pagedirectoriesheading=page.getByRole("heading", { name: "Platform Users & RBAC Governance", level: 1 })
  11  |         this.systemsettingsheading=page.getByRole("heading", { name: "System Settings & Configuration", level: 1 })
  12  |         this.profilebuttonheading=page.locator("//div[@class='text-xs font-bold text-white truncate']")
  13  |         this.platformdirectories=page.getByRole("button", { name: "Platform Directory", exact: true })
  14  |         this.platformdirectoriesheading=page.locator("//h1[text()='Platform Users & RBAC Governance']")
  15  |         this.systemsetting=page.getByRole("button", { name: "System Settings", exact: true })
  16  |         this.systemsettingheading=page.locator("//h1[text()='System Settings & Configuration']")
  17  |         this.platformname=page.locator("//input[contains(@name,'platformName')]")
  18  |         this.platformurl=page.locator("//input[@name='platformUrl']")
  19  |         this.platformemail=page.locator("//input[@name='supportEmail']")
  20  |         this.platformtimezone=page.locator("//select[@name='timeZone']")
  21  |         this.platformdateformat=page.locator("//input[@name='dateFormat']")
  22  |         this.platformlanguage=page.locator("//select[@name='language']")
  23  |         this.savebutton=page.locator("//button[text()='Save Platform Settings']")
  24  |         this.supportemail=this.platformemail
  25  |         this.timezone=this.platformtimezone
  26  |         this.dateformat=this.platformdateformat
  27  |         this.defaultlanguage=this.platformlanguage
  28  |         this.savebuttonplatform=this.savebutton
  29  |         //
  30  |         this.Emailbutton=page.locator("//button[text()='Email (SMTP)']")
  31  |         this.smsbutton=page.locator("//button[text()='SMS']")
  32  |         this.smsprovider=page.locator("//input[contains(@name,'smsProvider')]")
  33  |         this.senderphonenumber=page.locator("//input[@name='senderPhone']")
  34  |         this.accountSID=page.locator("//input[@placeholder='AC................................']")
  35  |         this.authToken=page.locator("//input[contains(@placeholder,'********')]")
  36  |         this.smstogglebutton=page.locator("//div[@class='w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:bg-black transition-all']")
  37  |         this.savesmsbutton=page.locator("//button[text()='Save SMS Settings']")
  38  |         //
  39  |         this.paymentgatewaybutton=page.locator("//button[text()='Payment']")
  40  |         this.paymentgatewayheading=page.locator("//h2[text()='Payment Gateway Configuration']")
  41  |         this.publishkey=page.locator("//input[contains(@placeholder,'pk_live_... or pk_test_...')]")
  42  |         this.secretkey=page.locator("//input[@placeholder='sk_live_... or sk_test_...']")
  43  |         this.razpeykey=page.locator("//input[@placeholder='rzp_live_... or rzp_test_...']")
  44  |         this.razpeysecret=page.locator("//input[@placeholder='Secret token...']")
  45  |         this.webhooksecret=page.locator("//input[@placeholder='whsec_... (Razorpay Dashboard > Webhooks)']")
  46  |         this.clientid=page.locator("//input[@placeholder='PayPal Client ID...']")
  47  |         this.clientsecret=page.locator("//input[@placeholder='PayPal Secret...']")
  48  |         this.savepaymentgatewaybutton=page.locator("//button[text()='Save Payment Settings']")
  49  | 
  50  |         //
  51  |         this.storage=page.locator("//button[text()='Storage']")
  52  |         this.storageheading=page.locator("//h2[text()='Storage Configuration']")
  53  |         this.storageprovider=page.locator("//input[@placeholder='AWS S3']")
  54  |         this.bucketname=page.locator("//input[@placeholder='hrmstech-hrms-storage']")
  55  |         this.region=page.locator("//input[@placeholder='us-east-1']")
  56  |         this.CDNurl=page.locator("//input[@placeholder='https://cdn.hrmstech.com']")
  57  |         this.accesskey=page.locator("//input[@placeholder='AKIA.......................']")
  58  |         this.secretkey=page.locator("//input[@placeholder='...............................']")
  59  |         this.maxfileuploadsize=page.locator("//input[@placeholder='50MB']")
  60  |         this.allowedfiletypes=page.locator("//input[@placeholder='pdf, doc, docx, xls, xlsx, jpg, png']")
  61  |         this.savebuttonstorage=page.locator("//button[text()='Save Storage Settings']")
  62  |         //
  63  |         this.system=page.locator("//button[text()='System']")
  64  |         this.systemheading=page.locator("//h2[text()='System Toggles']")
  65  |         this.systemtogglebutton=page.locator("//button[@class='relative inline-flex h-6 w-11 items-center rounded-full transition bg-gray-900']")
  66  |         this.savesystembutton=page.locator("//button[text()='Save System Settings']")
  67  |     }
  68  |     async verifyprofilebutton(){
> 69  |         await this.profilebutton.click()
      |                                  ^ Error: locator.click: Target page, context or browser has been closed
  70  |     }   
  71  |     async platformdirectoriesbuttonclick(){
  72  |         await this.platformdirectories.click()
  73  |     }
  74  |     async systemsettingbuttonclick(){
  75  |         await this.systemsetting.click()
  76  |     }
  77  |     async verifyplatformname(platformname){
  78  |         await this.platformname.clear()
  79  |         await this.platformname.fill(platformname)
  80  |     }   
  81  |     async verifyplatformurl(platformurl){
  82  |         await this.platformurl.clear()
  83  |         await this.platformurl.fill(platformurl)
  84  |     }   
  85  |     async verifyplatformemail(platformemail){
  86  |         await this.platformemail.clear()
  87  |         await this.platformemail.fill(platformemail)
  88  |     }   
  89  |     async verifyplatformtimezone(platformtimezone){
  90  |         await this.platformtimezone.selectOption(platformtimezone)
  91  |     }   
  92  |     async verifyplatformdateformat(platformdateformat){
  93  |         await this.platformdateformat.clear()
  94  |         await this.platformdateformat.fill(platformdateformat)
  95  |     }   
  96  |     async verifyplatformlanguage(platformlanguage){
  97  |         await this.platformlanguage.selectOption(platformlanguage)
  98  |     }  
  99  |     async clicksavebutton(){
  100 |         await this.savebutton.click()
  101 |     }
  102 |     async clickEmailbutton(){
  103 |         await this.Emailbutton.click()
  104 |     }
  105 |     async clicksmsbutton(){
  106 |         await this.smsbutton.click()
  107 |     }
  108 |     async verifysmsprovider(smsprovider){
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
```