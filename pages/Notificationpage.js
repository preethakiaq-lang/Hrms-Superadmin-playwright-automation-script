import {expect} from '@playwright/test'
import { off } from 'node:cluster';

export class Notificationpage{
    constructor(page) {
        this.page=page;
        this.notificationbutton = page.locator("//span[text()='Notification Templates']")
        this.notificationheading=page.locator("//h1[@class='text-lg font-bold text-slate-900 flex items-center gap-2']")
        this.notificationpagedetails=page.getByRole("heading", { level: 3 }).first()        
        this.newnotificationbutton=page.getByRole("button", { name: "New Template", exact: true })
        this.newnotificationpageheader=page.getByRole("heading", { name: "Create Notification Template", exact: true })
        this.notificationtitle = page.locator("//input[@placeholder='Enter notification title']")
       
        this.createnotificationbutton = page.locator("//button[text()='Save Template']")
        this.successmessage =page.getByRole("alert").filter({hasText: /Template created successfully/,}).first()
        this.editnotificationbutton=page.locator("button.p-1.text-slate-400.hover\\:text-slate-700.rounded").first()
        this.editnotificationtext = page.locator("//h3[text()='Edit Notification Template']")
        this.editsuccessmessage=page.getByRole("alert").filter({hasText: /Template updated successfully/,}).first()
        this.deletenotificationiconbutton=page.locator("button.p-1.text-slate-400.hover\\:text-red-600.rounded").first()  
        this.deletesucess =page.getByRole("alert").filter({hasText: /Template deleted successfully/,}).first()
       //
       this.notificationname=page.getByPlaceholder("e.g. Employee Welcome Letter")
       this.categoryname=page.getByPlaceholder("e.g. Onboarding, Security, Payroll")
       this.emailsubject=page.getByPlaceholder("e.g. Welcome to {{company_name}}")
       this.messagecontent=page.getByPlaceholder("Type message content with dynamic variable placeholders...")
       this.dynamiccontent=page.getByPlaceholder("{{employee_name}}, {{company_name}}, {{otp_code}}")
       //
       this.smstemplate= page.locator("//button[text()='SMS Templates']")
       this.smspagecontent= page.locator("//div[contains(@class,'flex flex-col items-center justify-center p-8 text-center bg-white rounded-xl border border-slate-200/80 shadow-xs')]")
      this.searchnotification=page.getByPlaceholder("Search templates")
    this.searchnotificationtable=page.getByRole("heading", { level: 3 })
    this.noemailnotification=page.getByRole("heading", { name: "No EMAIL Templates Configured", exact: true })
    }
    async verifynotificationbutton(){
        await this.notificationbutton.click()
    }
    async verifysmstemplatebutton(){
        await this.smstemplate.click()
    }
   async newnotificationbuttonclick(){
        await this.newnotificationbutton.click()
   
   }
   async verifynotificationname(notificationname){
        await this.notificationname.fill(notificationname)
    }
    async verifycategoryname(categoryname){
        await this.categoryname.fill(categoryname)
    }   
    async verifyemailsubject(emailsubject){
        await this.emailsubject.fill(emailsubject)
    }   
    async verifymessagecontent(messagecontent){
        await this.messagecontent.fill(messagecontent)
    }   
    async verifydynamiccontent(dynamiccontent){
        await this.dynamiccontent.fill(dynamiccontent)
    }   
    async clickcreatenotificationbutton(){
        await this.createnotificationbutton.click()
    }
    async clickeditnotificationbutton(){
        await this.editnotificationbutton.click()
    }
    async clickdeletenotificationiconbutton(){
        await this.deletenotificationiconbutton.click()
    }
    async verifysmstemplate(){
        await this.smstemplate

    }
    async entersearchnotification(searchnotification){
        await this.searchnotification.fill(searchnotification)
    }   

}