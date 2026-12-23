import {expect} from '@playwright/test'
import { off } from 'node:cluster';

export class Homepage{
    constructor(page) {
        this.page=page;
        this.tenantmanagement = page.getByText(/Tenant Management/).first()
       this.tenantmanagementheadinbg = page.getByText(/Tenant & Organization Management/).first()
       this.tenantsummaycards =page.locator("//div[@class='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4']")
       this.tenantlist  =page.locator("//div[@class='overflow-x-auto']")
       this.allstatus = page.locator("(//select[@class='px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium text-gray-700 outline-none cursor-pointer'])[1]")
       this.dbstatus = page.locator("(//select[@class='px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium text-gray-700 outline-none cursor-pointer'])[2]")
       this.searchtenant = page.locator("//input[@placeholder='Search tenant name, code, domain, email...']")
      this.cardcount = page.locator("//h3[@class='text-2xl font-bold text-gray-900 mt-1']")
      this.cardCountText = page.getByText("Total Tenants").locator("xpath=following-sibling::h3")
      this.tenantRows =page.getByRole("rowgroup").nth(1).getByRole("row");
      //
      
      this.newtenant = page.getByText(/Add New Tenant/).first()
      this.alertmessage = page.locator("//div[@role='alert']")
      this.tenantname = page.locator("//input[@name='companyName']")
      this.tenantcode = page.locator("//input[@name='tenantCode']")
      this.tenantdomain = page.locator("//input[@name='domain']")
      this.industrytype = page.locator("//select[@name='industry']")
      this.countrytype = page.locator("//select[@name='country']")
      this.nextstepbutton = page.getByRole("button", { name: "Next Step", exact: true,});
      this.tickgreencolourchange = page.locator("//*[(@class='lucide lucide-check w-4 h-4')]")
      this.errormessage = page.getByRole("alert").filter({hasText: /Please fill in/,}).first()
      this.passworderror = page.getByRole("alert").filter({hasText: /Password must be at least 6 characters/,}).first()
      //
      this.officialmail = page.locator("//input[@type='email']")
      this.officialcontact = page.locator("//input[@type='tel']")
      this.currencytype = page.locator("//select[@name='currency']")
      this.timezone = page.locator("//select[@name='timeZone']")
      
      this.adminStepHeading = page.getByRole("heading", {name: "3. Initial Tenant Administrator Setup",
});

//
this.tenantmail= page.locator("//input[@value='vxvxfb@gmail.com']")
this.adminpassword = page.locator("//input[@name='password']")
this.subscriptionDbStepHeading = page.getByRole("heading", {name: "4. Multi-Tenant Database Strategy & Subscription",
});
//
this.databasestrategy = page.locator("//div[@class='p-4 rounded-xl border-2 transition-all cursor-pointer border-black bg-gray-50/70 ring-2 ring-black/5']")
this.subcriptionplan = page.locator("//select[@name='plan']")
this.billingcycle = page.locator("//select[@name='billingCycle']")
this.employeelicense = page.locator("//input[@type='number']")
this.modulesfeatures =page.getByRole("button", { name: "Recruitment", exact: true,})
this.provisiontenantbutton = page.getByRole("button", { name: "Provision Tenant", exact: true,});
this.successtoastmessage = page.locator("//div[@class='Toastify__toast Toastify__toast-theme--light Toastify__toast--error']")
this.editiconbutton= page.locator("(//button[@title='View Details'])[1]")
this.edittenantdetails=page.locator("//div[@class='grid grid-cols-2 gap-3 text-xs']")
this.activatebutton=page.locator("(//button[@title='Activate Tenant'])[1]")
this.deletebutton=page.locator("(//button[@title='Archive Tenant'])[1]")

this.deletesucess =page.getByRole("alert").filter({hasText: /archieved successfully/,}).first()
this.closebutton =page.getByRole("button", { name: "Close", exact: true,});
    }

    async clickTenantmanagement(){
        await this.tenantmanagement.click()
    }
    async getTenantmanagementheading(){
        return await this.tenantmanagementheadinbg.textContent()
    } 
    async getTenantsummarycards(){
        return await this.tenantsummaycards.allTextContents()
    }
    async getTenantlist(){
        return await this.tenantlist.allTextContents()
    }
    async getAllstatus(){
        return await this.allstatus.allTextContents()
    }  
    async getDbstatus(){
        return await this.dbstatus.allTextContents()
    }  
    async enterSearchtenant(searchtext){
        await this.searchtenant.fill(searchtext)
    }
    async getSearchtenant(){
        return await this.searchtenant.inputValue()
    }
    async selectAllstatus(status){
        await this.allstatus.selectOption({label: status})
    }
    async selectDbstatus(status){
        await this.dbstatus.selectOption({label: status})
    }

    async clickNewtenant(){
        await this.newtenant.click()
    }   

    async enterTenantname(tenantname){
        await this.tenantname.fill(tenantname)
    }      

    async enterTenantcode(tenantcode){
        await this.tenantcode.fill(tenantcode)
    }
    async enterTenantdomain(tenantdomain){
        await this.tenantdomain.fill(tenantdomain)
    }
    async selectIndustrytype(industrytype){
        await this.industrytype.selectOption({label: industrytype})
    }
    async selectCountrytype(countrytype){
        await this.countrytype.selectOption({label: countrytype})
    }   
    async clickNextstepbutton(){
        await this.nextstepbutton.click()
    }
    async enterOfficialmail(value){
        await this.officialmail.fill(value)
    }
    async enterOfficialphone(value){
        await this.officialcontact.fill(value)
    }
    async selectCurrencytype(currencytype){
        await this.currencytype.selectOption({label: currencytype})
    }
    async selectTimezone(timezone){
        await this.timezone.selectOption({label: timezone})
    }
 async enterfirststepdetails(){
        await this.enterTenantname.fill('cliq')
        await this.enterTenantcode.fill('cliq123')
        await this.enterTenantdomain.fill('cliq.com')
        await this.nextstepbutton.click()
       
    }
    async entertenantpassword(value){
        await this.adminpassword.fill(value)
    }
    async selectSubscriptionplan(value){
        await this.subcriptionplan.selectOption({label: value})
    }
    async selectBillingcycle(value){
        await this.billingcycle.selectOption({label: value})
    }   
    async enterEmployeelicense(value){
        await this.employeelicense.fill(value)
    }

async clickModulesfeatures(){
    await this.modulesfeatures.click()
    
}
async clickProvisiontenantbutton(){
    await this.provisiontenantbutton.click()    
}
async verifyclickediticonbutton(){
    await this.editiconbutton.click()
}
async verifyactivatebutton(){
    await this.activatebutton.click()
}
async verifydeleteiconbutton(){
    await this.deletebutton.click()
}
async verifyclosebutton(){
    await this.closebutton.click()
}
}