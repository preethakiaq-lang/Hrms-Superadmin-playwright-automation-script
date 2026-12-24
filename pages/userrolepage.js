import {expect} from '@playwright/test'

export class userrolepage{
    constructor(page) {
        this.page=page;
        this.userrolebutton=page.locator("//span[text()='Users & Roles']")
        this.userdirectorybutton=page.locator("//span[text()='User Directory']")
        this.userroleheader=page.locator("//h1[@class='text-lg font-bold text-slate-900 flex items-center gap-2']")
        this.summarycards=page.locator("//div[@class='grid grid-cols-1 sm:grid-cols-3 gap-3.5']")
        this.refreshbutton=page.locator("//button[@class='inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition border border-slate-200 cursor-pointer']")
        this.adduserbutton=page.locator("//button[@class='inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-red-600 hover:bg-red-700 text-white rounded-lg transition shadow-sm cursor-pointer']")
        this.adduserheader=page.locator("//h3[@class='text-sm font-bold text-slate-900']")
        this.Emailaddressfield=page.locator("//input[@placeholder='admin@platform.io']")
        this.initialpasswordfield=page.locator("//input[@placeholder='••••••••']")
        this.phonenumberfield=page.locator("//input[@placeholder='+1 (555) 000-0000']")
        this.Assignedrolefield=page.locator("//select[@class='w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 outline-none bg-white']")
        this.createuserbutton=page.locator("//button[@type='submit']");
        this.errormessage=page.getByRole("alert").filter({hasText: /Request failed/,}).first()
        this.successmessage=page.locator("//h3[@class='text-sm font-bold text-slate-900']")

//
       this.rolemanagementbutton=page.locator("//span[text()='Role Management']")
       this.rolemanagementpagecontent =page.locator("//div[@class='grid grid-cols-1 sm:grid-cols-3 gap-3.5']")
       this.createuserrolebutton=page.locator("//button[text()=' Create Platform Role']")
       this.createroleheheader=page.locator("//h3[text()='Create Platform Role']")
       this.rolenamefield=page.locator("//input[@placeholder='e.g. BILLING_ADMIN']")
    this.roledescriptionfield=page.locator("//input[@placeholder='Describe scope of authority']")
    this.createbutton=page.locator("//button[@type='submit']")
     this.permissionmanagementbutton=page.locator("//button[@class='px-3 py-1.5 text-xs font-medium rounded-lg transition cursor-pointer bg-red-50 text-red-700 border border-red-200 font-semibold']")
this.permissionpagecontent=page.locator("//h3[@class='text-sm font-bold text-slate-800 mb-1']")

this.attachmentcheckbox=page.locator("(//input[@type='checkbox'])[1]")
    }


    async clickuserrolebutton(){
        await this.userrolebutton.click()
    }
    async clickuserdirectorybutton(){
        await this.userdirectorybutton.click()
    }
    async refreshuserrolepage(){
        await this.refreshbutton.click()
    }
    async clickadduserbutton(){
        await this.adduserbutton.click()
    }
    async enteremailaddress(email){
        await this.Emailaddressfield.fill(email)
    }
    async enterinitialpassword(password){
        await this.initialpasswordfield.fill(password)
    }
    
    async enterphonenumber(phonenumber){
        await this.phonenumberfield.fill(phonenumber)
    }   

    async selectassignedrole(role){
        await this.Assignedrolefield.selectOption({label: role})
    }
    async verifycreateuserbutton(){
        await this.createuserbutton.click()
    }
    async clickrolemanagementbutton(){
        await this.rolemanagementbutton.click()
    }
    async clickcreateuserrolebutton(){
        await this.createuserrolebutton.click()
    }
    async enterrolename(rolename){
        await this.rolenamefield.fill(rolename)
    }   
    async enterroledescription(roledescription){
        await this.roledescriptionfield.fill(roledescription)
    }
    async clickcreatebutton(){
        await this.createbutton.click()
    }
    async clickpermissionmanagementbutton(){
        await this.permissionmanagementbutton.click()
    }
    async verifycheckbox(){
        await this.attachmentcheckbox.check()
    }


}