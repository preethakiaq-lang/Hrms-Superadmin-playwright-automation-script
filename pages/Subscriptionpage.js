import {expect} from '@playwright/test'
import { off } from 'node:cluster';

export class Subscriptionpage{
    constructor(page) {
        this.page=page;
        this.subscriptionbilling = page.locator("//span[text()='Subscription & Billing']")
        this.subscriptionheading=page.locator("//h1[text()=' Subscription & Plan Management']")      
        this.subscriptionpagedetails=page.locator("//div[@class='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4']")
        this.refreshbutton = page.locator("//button[text()=' Refresh']")
        this.newsubscriptionplan=page.locator("//button[text()=' New Subscription Plan']")
       this.newsubscriptionpageheader = page.locator("h3", {
  hasText: "Create Subscription Plan",
});
        // this.newsubsciptionpageheader=page.locator("//h3[text()='Create Subscription Plan']")
        this.plancode = page.locator("//input[@placeholder='e.g. ENTERPRISE_PLUS']")
        this.displayname=page.locator("//input[@placeholder='e.g. Enterprise Plus Tier']")
        this.monthlypice= page.locator("//input[@type='number']")
        this.currency=page.locator("(//input[@type='text'])[5]")
        this.createplan=page.locator("//button[text()='Create Plan']")
        this.description=page.locator("//textarea[@placeholder='Summary of modules and capabilities provided']")
        this.successmessage =page.getByRole("alert").filter({hasText: /Subscription plan created successfully/,}).first()
        this.editplan = page.locator("(//button[@class='p-1 text-slate-400 hover:text-slate-700 rounded'])[1]")
        this.editplantext = page.locator("//h3[text()='Edit Subscription Plan']")
        this.savechanges = page.locator("//button[text()='Save Changes']")
        this.editsuccessmessage=page.getByRole("alert").filter({hasText: /Plan updated successfully/,}).first()
        this.deleteiconbutton=page.locator("(//button[@title='Delete Plan'])[1]")
        this.deleteconfirmbutton=page.locator("//button[text()='Delete']")
        this.cancelbutton=page.locator("//button[text()='Cancel']")
        this.editheading= page.locator("//h3[text()='Edit Subscription Plan']")
        this.deletesucess =page.getByRole("alert").filter({hasText: /Plan deleted successfully/,}).first()
       //
       this.billingtab = page.getByRole('button', { name: 'Billing & MRR Overview' });
       this.transactionstab = page.getByRole('button', { name: 'Transactions & Invoices' });
 
    // Billing & MRR tab
     this.revenueheading = page.getByText('Platform Recurring Revenue Telemetry');
    this.billingpagecontent=page.locator("//div[@class='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5']")
    
 
    // Transactions tab
    this.transactionheading = page.getByText('Platform Transaction History');
    this.searchinvoice = page.locator("(//input[@placeholder='Search invoice or tenant...'])[1]");
    this.statusfilter = page.locator("(//select[@class='px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg outline-none text-slate-700'])[1]");
    this.gatewayfilter = page.locator("(//select[@class='px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg outline-none text-slate-700'])[2]");
    this.notransactions = page.getByText('No transactions recorded yet'); 
    this.pagecontent = page.locator('//div[@class=\'py-12 text-center rounded-xl bg-slate-50/50 border border-dashed border-slate-200\']'); // Locator for the entire page content
    
    //this.statusfilter = page.getByRole('combobox').nth(0);
//this.gatewayfilter = page.getByRole('combobox').nth(1);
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
    await this.plancode.clear()
    await this.plancode.fill(plancode)
}
async entersubscriptiondisplayname(displayname){
    await this.displayname.clear()
    await this.displayname.fill(displayname)        
}
async entersubscriptionmonthlyprice(monthlyprice){
    await this.monthlypice.clear()
    await this.monthlypice.fill(monthlyprice)   
}
async entersubscriptiondescription(description){
    await this.description.clear()
    await this.description.fill(description)   
}   

async entersubscriptioncurrency(currency){
    await this.currency.clear()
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

  async clickbillingtab() {
    await this.billingtab.click();
  }
 
  async clicktransactionstab() {
    await this.transactionstab.click();
  }
 
  async entersearchinvoice(searchinvoice) {
    await this.searchinvoice.fill(searchinvoice);
  }
 
  async selectstatusfilter(statusfilter) {
    await this.statusfilter.selectOption({ label:statusfilter });
  }
 
  async selectgatewayfilter(gatewayfilter) {
    await this.gatewayfilter.selectOption({ label:gatewayfilter });
  }

}