import {expect} from '@playwright/test'
import { off } from 'node:cluster';

export class Subscriptionpage{
    constructor(page) {
        this.page=page;
        this.subscriptionbilling = page.locator("//span[text()='Subscription & Billing']")
        this.subscriptionheading=page.locator("//h1[text()=' Subscription & Plan Management']")
        this.subscriptionpagedetails=page.locator("(//div[contains(@class,'bg-white rounded-xl border border-slate-200/80 shadow-sm p-4.5 ')])[1]")
        this.refreshbutton = page.locator("//button[text()=' Refresh']")
        this.newsubscriptionplan=page.locator("//button[text()=' New Subscription Plan']")
        this.newsubsciptionpageheader=page.locator("//h3[text()='Create Subscription Plan']")
        this.plancode = page.locator("//input[@placeholder='e.g. ENTERPRISE_PLUS']")
        this.displayname=page.locator("//input[@placeholder='e.g. Enterprise Plus Tier']")
        this.monthlypice= page.locator("//input[@type='number']")
        this.currency=page.locator("(//input[@type='text'])[5]")
        this.createplan=page.locator("//button[text()='Create Plan']")
        this.successmessage =page.getByRole("alert").filter({hasText: /Subscription plan created successfully/,}).first()
        this.editplan = page.locator("(//button[@class='p-1 text-slate-400 hover:text-slate-700 rounded'])[1]")
        this.editplantext = page.locator("//h3[text()='Edit Subscription Plan']")
        this.savechanges = page.locator("//button[text()='Save Changes']")
        this.editsuccessmessage=page.getByRole("alert").filter({hasText: /Plan updated successfully/,}).first()
        this.deleteiconbutton=page.locator("(//button[@title='Delete Plan'])[1]")
        this.deleteconfirmbutton=page.locator("//button[text()='Delete']")
        this.cancelbutton=page.locator("//button[text()='Cancel']")
        this.editheading= page.locator("//h3[text()='Edit Subscription Plan']")
        this.deletesucess =page.getByRole("alert").filter({hasText: /Plan deleted successfullyy/,}).first()
        
    }  

    async verifysubscriptionbilling(){
        await this.subscriptionbilling.click()
    }

async refreshsubscriptionpage(){
    await this.refreshbutton.click()    
}
async clicknewsubscriptionplan(){
    await this.newsubscriptionplan.click()
}
async entersubscriptionplancode(plancode){
    await this.plancode.fill(plancode)
}
async entersubscriptiondisplayname(displayname){
    await this.displayname.fill(displayname)        
}
async entersubscriptionmonthlyprice(monthlyprice){
    await this.monthlypice.fill(monthlyprice)   
}
async entersubscriptioncurrency(currency){
    await this.currency.fill(currency)         
}
async clickcreateplanbutton(){
    await this.createplan.click()   
}
async clickeditplanbutton(){
    await this.editplan.click()   
}
async clicksavechangesbutton(){
    await this.savechanges.click()   
}
async clickdeleteplanbutton(){
    await this.deleteiconbutton.click()   
}
async clickdeleteconfirmbutton(){
    await this.deleteconfirmbutton.click()
}
async clickcancelbutton(){
    await this.cancelbutton.click()
}
async deletesubscriptionplan(){
    await this.deleteiconbutton.click()
}


}