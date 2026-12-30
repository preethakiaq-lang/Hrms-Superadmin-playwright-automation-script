import {expect} from '@playwright/test'
import { off } from 'node:cluster';

export class Profilepage{
    constructor(page) {
        this.page=page;
        this.profilebutton = page.getByRole("button", { name: /superadmin@hrms\.com/i })
        this.profileheading=page.getByText("Session Active (Full Access)", { exact: true })
        this.profilemenu=page.getByText("Session Active (Full Access)", { exact: true })
        this.pagedirectoriesheading=page.getByRole("heading", { name: "Platform Users & RBAC Governance", level: 1 })
        this.systemsettingsheading=page.getByRole("heading", { name: "System Settings & Configuration", level: 1 })
        this.profilebuttonheading=page.locator("//div[@class='text-xs font-bold text-white truncate']")
        this.platformdirectories=page.getByRole("button", { name: "Platform Directory", exact: true })
        this.platformdirectoriesheading=page.locator("//h1[text()='Platform Users & RBAC Governance']")
        this.systemsetting=page.getByRole("button", { name: "System Settings", exact: true })
        this.systemsettingheading=page.locator("//h1[text()='System Settings & Configuration']")
        this.platformname=page.locator("//input[contains(@name,'platformName')]")
        this.platformurl=page.locator("//input[@name='platformUrl']")
        this.platformemail=page.locator("//input[@name='supportEmail']")
        this.platformtimezone=page.locator("//select[@name='timeZone']")
        this.platformdateformat=page.locator("//input[@name='dateFormat']")
        this.platformlanguage=page.locator("//select[@name='language']")
        this.savebutton=page.locator("//button[text()='Save Platform Settings']")
        this.supportemail=this.platformemail
        this.timezone=this.platformtimezone
        this.dateformat=this.platformdateformat
        this.defaultlanguage=this.platformlanguage
        this.savebuttonplatform=this.savebutton
        //
        this.Emailbutton=page.getByRole("button", { name: "Email (SMTP)", exact: true })
        this.smtphost=page.getByRole("textbox", { name: "SMTP Host", exact: true })
        this.smtpport=page.getByRole("spinbutton", { name: "SMTP Port", exact: true })
        this.smtpusername=page.getByRole("textbox", { name: "User Name", exact: true })
        this.smtppassword=page.getByRole("textbox", { name: "Password", exact: true })
        this.fromemail=page.getByRole("textbox", { name: "From Email", exact: true })
        this.fromname=page.getByRole("textbox", { name: "From Name", exact: true })
        this.savesmtpsettingsbutton=page.locator("button").filter({ hasText: "Save SMTP Settings" })
        this.brandingbutton=page.getByRole("button", { name: "Branding", exact: true })
        this.primarycolor=page.getByText("Primary Color", { exact: true }).locator("xpath=following::input[1]")
        this.secondarycolor=page.getByText("Secondary Color", { exact: true }).locator("xpath=following::input[1]")
        this.accentcolor=page.getByText("Accent Color", { exact: true }).locator("xpath=following::input[1]")
        this.platformlogourl=page.getByText("Platform Logo URL", { exact: true }).locator("xpath=following::input[1]")
        this.faviconurl=page.getByText("Favicon URL", { exact: true }).locator("xpath=following::input[1]")
        this.loginbannerurl=page.getByText("Login Banner URL", { exact: true }).locator("xpath=following::input[1]")
        this.savebrandingsettingsbutton=page.locator("button").filter({ hasText: "Save Branding Settings" })
        this.smsbutton=page.getByRole("button", { name: "SMS", exact: true })
        this.smsprovider=page.getByRole("textbox", { name: "SMS Provider", exact: true })
        this.senderphonenumber=page.getByRole("textbox", { name: "Sender Phone Number", exact: true })
        this.accountsid=page.getByRole("textbox", { name: "Account SID", exact: true })
        this.authtoken=page.getByRole("textbox", { name: "Auth Token", exact: true })
        this.smstogglebutton=page.getByRole("checkbox").first()
        this.savebuttonsms=page.getByRole("button", { name: "Save SMS Settings", exact: true })
        //
        this.paymentgatewaybutton=page.getByRole("button", { name: "Payment", exact: true })
        this.paymentgatewayheading=page.locator("//h2[text()='Payment Gateway Configuration']")
        this.stripepublishablekey=page.getByRole("textbox", { name: "Publishable Key", exact: true })
        this.stripesecretkey=page.getByRole("textbox", { name: "Secret Key", exact: true })
        this.razorpaykeyid=page.getByRole("textbox", { name: "Key ID", exact: true })
        this.razorpaykeysecret=page.getByRole("textbox", { name: "Key Secret / Auth Token", exact: true })
        this.razorpaywebhooksecret=page.getByRole("textbox", { name: "Webhook Secret", exact: true })
        this.paypalclientid=page.getByRole("textbox", { name: "Client ID", exact: true })
        this.paypalclientsecret=page.getByRole("textbox", { name: "Client Secret", exact: true })
        this.savebuttonpayment=page.getByRole("button", { name: "Save Payment Settings", exact: true }).or(
            page.locator("button").filter({ hasText: "Save Payment Settings" })
        )

        //
        this.storage=page.getByRole("button", { name: "Storage", exact: true })
        this.storageheading=page.locator("//h2[text()='Storage Configuration']")
        this.storageprovider=page.getByText("Storage Provider", { exact: true }).locator("xpath=following::input[1]")
        this.bucketname=page.getByText("Bucket Name", { exact: true }).locator("xpath=following::input[1]")
        this.region=page.getByText("Region", { exact: true }).locator("xpath=following::input[1]")
        this.cdnurl=page.getByText("CDN URL", { exact: true }).locator("xpath=following::input[1]")
        this.accesskeyid=page.getByText("Access Key ID", { exact: true }).locator("xpath=following::input[1]")
        this.secretaccesskey=page.getByText("Secret Access Key", { exact: true }).locator("xpath=following::input[1]")
        this.maxfilesize=page.getByText("Max File Size", { exact: true }).locator("xpath=following::input[1]")
        this.allowedfiletypes=page.getByText("Allowed File Types", { exact: true }).locator("xpath=following::input[1]")
        this.savebuttonstorage=page.getByRole("button", { name: "Save Storage Settings", exact: true })

        //
        this.system=page.getByRole("button", { name: "System", exact: true })
        this.systemheading=page.locator("//h2[text()='System Toggles']")
        this.systemtogglebutton=page.getByRole("checkbox")
        this.maintenancetogglebutton=page.getByText("Maintenance Mode", { exact: true }).locator("xpath=following::button[1]")
        this.allownewregistrationtogglebutton=page.getByText("Allow New Registrations", { exact: true }).locator("xpath=following::button[1]")
        this.publicapiaccessToggle=page.getByText("Public API Access", { exact: true }).locator("xpath=following::button[1]")
        this.emailnotificationtogglebutton=page.getByText("Email Notifications", { exact: true }).locator("xpath=following::button[1]")
        this.smsnotificationtogglebutton=page.getByText("SMS Notifications", { exact: true }).locator("xpath=following::button[1]")
        this.enforce2fatogglebutton=page.getByText("Enforce 2FA", { exact: true }).locator("xpath=following::button[1]")
        this.savesystembutton=page.getByRole("button", { name: "Save System Settings", exact: true })
        this.profplatformle=page.getByRole("button", { name: "Platform", exact: true })
        this.signout=page.getByRole("button",{name: "Sign Out of Platform", exact: true})
    }
    async verifyprofilebutton(){
        await this.profilebutton.click()
    }   
    async platformdirectoriesbuttonclick(){
        await this.platformdirectories.click()
    }
    async systemsettingbuttonclick(){
        await this.systemsetting.click()
    }
    async verifyplatformname(platformname){
        await this.platformname.clear()
        await this.platformname.fill(platformname)
    }   
    async verifyplatformurl(platformurl){
        await this.platformurl.clear()
        await this.platformurl.fill(platformurl)
    }   
    async verifyplatformemail(platformemail){
        await this.platformemail.clear()
        await this.platformemail.fill(platformemail)
    }   
    async verifyplatformtimezone(platformtimezone){
        await this.platformtimezone.selectOption(platformtimezone)
    }   
    async verifyplatformdateformat(platformdateformat){
        await this.platformdateformat.clear()
        await this.platformdateformat.fill(platformdateformat)
    }   
    async verifyplatformlanguage(platformlanguage){
        await this.platformlanguage.selectOption(platformlanguage)
    }  
    async clicksavebutton(){
        await this.savebutton.click()
    }
    async clickEmailbutton(){
        await this.Emailbutton.click()
    }
    async verifyemailbutton(){
        await this.Emailbutton.click()
    }
    async clicksmsbutton(){
        await this.smsbutton.click()
    }
    async verifysmsbutton(){
        await this.smsbutton.click()
    }
    async verifysmsprovider(smsprovider){
        await this.smsprovider.clear()
        await this.smsprovider.fill(smsprovider)
    }   
    async verifysenderphonenumber(senderphonenumber){
        await this.senderphonenumber.clear()
        await this.senderphonenumber.fill(senderphonenumber)
    }
    async verifyaccountsid(accountsid){
        await this.accountsid.clear()
        await this.accountsid.fill(accountsid)
    }
    async verifyauthtoken(authtoken){
        await this.authtoken.clear()
        await this.authtoken.fill(authtoken)
    }
    async clicksmstogglebutton(){
        await this.smstogglebutton.click()
    }
    async clicksavesmsbutton(){
        await this.savesmsbutton.click()
    }
    async clickpaymentgatewaybutton(){
        await this.paymentgatewaybutton.click()
    }
    async verifypaymentbutton(){
        await this.paymentgatewaybutton.click()
    }
    async verifystripepublishablekey(stripepublishablekey){
        await this.stripepublishablekey.clear()
        await this.stripepublishablekey.fill(stripepublishablekey)
    }
    async verifystripesecretkey(stripesecretkey){
        await this.stripesecretkey.clear()
        await this.stripesecretkey.fill(stripesecretkey)
    }
    async verifyrazorpaykeyid(razorpaykeyid){
        await this.razorpaykeyid.clear()
        await this.razorpaykeyid.fill(razorpaykeyid)
    }
    async verifyrazorpaykeysecret(razorpaykeysecret){
        await this.razorpaykeysecret.clear()
        await this.razorpaykeysecret.fill(razorpaykeysecret)
    }
    async verifyrazorpaywebhooksecret(razorpaywebhooksecret){
        await this.razorpaywebhooksecret.clear()
        await this.razorpaywebhooksecret.fill(razorpaywebhooksecret)
    }
    async verifypaypalclientid(paypalclientid){
        await this.paypalclientid.clear()
        await this.paypalclientid.fill(paypalclientid)
    }
    async verifypaypalclientsecret(paypalclientsecret){
        await this.paypalclientsecret.clear()
        await this.paypalclientsecret.fill(paypalclientsecret)
    }
    async clicksavepaymentgatewaybutton(){
        await this.savebuttonpayment.click()
    }
async clickstoragebutton(){
    await this.storage.click()
}
async verifystoragebutton(){
    await this.storage.click()
}
async verifystorageprovider(storageprovider){
    await this.storageprovider.clear()
    await this.storageprovider.fill(storageprovider)
}
async verifybucketname(bucketname){
    await this.bucketname.clear()
    await this.bucketname.fill(bucketname)
}
async verifyregion(region){
    await this.region.clear()
    await this.region.fill(region)
}
async verifycdnurl(cdnurl){
    await this.cdnurl.clear()
    await this.cdnurl.fill(cdnurl)
}
async verifyaccesskeyid(accesskeyid){
    await this.accesskeyid.clear()
    await this.accesskeyid.fill(accesskeyid)
}
async verifysecretaccesskey(secretaccesskey){
    await this.secretaccesskey.clear()
    await this.secretaccesskey.fill(secretaccesskey)
}
async verifymaxfilesize(maxfilesize){
    await this.maxfilesize.clear()
    await this.maxfilesize.fill(maxfilesize)
}
async verifyallowedfiletypes(allowedfiletypes){
    await this.allowedfiletypes.clear()
    await this.allowedfiletypes.fill(allowedfiletypes)
}
async clicksavebuttonstorage(){
    await this.savebuttonstorage.click()
}
async verifysystembutton(){
    await this.system.click()
}
    async verifypagedirectoriesbutton(){
        await this.platformdirectories.click()
    }
    async verifysystemsettingsbutton(){
        await this.systemsetting.click()
    }
    async verifyplatformbutton(){
        await this.profplatformle.click()
    }
    async verifysignoutbutton(){
        await this.signout.click()
    }
}