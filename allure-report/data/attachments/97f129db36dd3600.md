# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Subscription.feature.spec.js >> HRMS super Admin panel userandroles management >> verify subscription page content >> Example #2
- Location: .features-gen\features\Subscription.feature.spec.js:25:9

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for locator('//span[text()=\'Subscription & Billing\']')

```

# Test source

```ts
  1   | import {expect} from '@playwright/test'
  2   | import { off } from 'node:cluster';
  3   | 
  4   | export class Subscriptionpage{
  5   |     constructor(page) {
  6   |         this.page=page;
  7   |         this.subscriptionbilling = page.locator("//span[text()='Subscription & Billing']")
  8   |         this.subscriptionheading=page.locator("//h1[text()=' Subscription & Plan Management']")      
  9   |         this.subscriptionpagedetails=page.locator("//div[@class='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4']")
  10  |         this.refreshbutton = page.locator("//button[text()=' Refresh']")
  11  |         this.newsubscriptionplan=page.locator("//button[text()=' New Subscription Plan']")
  12  |        this.newsubscriptionpageheader = page.locator("h3", {
  13  |   hasText: "Create Subscription Plan",
  14  | });
  15  |         // this.newsubsciptionpageheader=page.locator("//h3[text()='Create Subscription Plan']")
  16  |         this.plancode = page.locator("//input[@placeholder='e.g. ENTERPRISE_PLUS']")
  17  |         this.displayname=page.locator("//input[@placeholder='e.g. Enterprise Plus Tier']")
  18  |         this.monthlypice= page.locator("//input[@type='number']")
  19  |         this.currency=page.locator("(//input[@type='text'])[5]")
  20  |         this.createplan=page.locator("//button[text()='Create Plan']")
  21  |         this.successmessage =page.getByRole("alert").filter({hasText: /Subscription plan created successfully/,}).first()
  22  |         this.editplan = page.locator("(//button[@class='p-1 text-slate-400 hover:text-slate-700 rounded'])[1]")
  23  |         this.editplantext = page.locator("//h3[text()='Edit Subscription Plan']")
  24  |         this.savechanges = page.locator("//button[text()='Save Changes']")
  25  |         this.editsuccessmessage=page.getByRole("alert").filter({hasText: /Plan updated successfully/,}).first()
  26  |         this.deleteiconbutton=page.locator("(//button[@title='Delete Plan'])[1]")
  27  |         this.deleteconfirmbutton=page.locator("//button[text()='Delete']")
  28  |         this.cancelbutton=page.locator("//button[text()='Cancel']")
  29  |         this.editheading= page.locator("//h3[text()='Edit Subscription Plan']")
  30  |         this.deletesucess =page.getByRole("alert").filter({hasText: /Plan deleted successfullyy/,}).first()
  31  |        //
  32  |        this.billingtab = page.getByRole('button', { name: 'Billing & MRR Overview' });
  33  |        this.transactionstab = page.getByRole('button', { name: 'Transactions & Invoices' });
  34  |  
  35  |     // Billing & MRR tab
  36  |      this.revenueheading = page.getByText('Platform Recurring Revenue Telemetry');
  37  |      this.gatewaysync = page.getByText('Live Gateway Sync');
  38  |      this.billingcardmrr = page.getByText('MRR').locator('xpath=following-sibling::h3');
  39  |      this.billingcardarr = page.getByText('ARR').locator('xpath=following-sibling::h3');
  40  |      this.billingcardpaymentsuccessrate = page.getByText('Payment Success Rate').locator('xpath=following-sibling::h3');
  41  |      this.billingcardtotaltransactions = page.getByText('Total Transactions').locator('xpath=following-sibling::h3');
  42  |      this.billingcardrefundedtransactions = page.getByText('Refunded Transactions').locator('xpath=following-sibling::h3');
  43  |      this.billingcardfailedtransactions = page.getByText('Failed Transactions').locator('xpath=following-sibling::h3');
  44  |      this.billingcardtotalrevenue = page.getByText('Total Revenue').locator('xpath=following-sibling::h3');
  45  |      this.billingcardtotalrefunds = page.getByText('Total Refunds').locator('xpath=following-sibling::h3');
  46  |      this.billingcardtotalfailed = page.getByText('Total Failed').locator('xpath=following-sibling::h3');
  47  |      this.billingcardtotalgateways = page.getByText('Total Gateways').locator('xpath=following-sibling::h3');
  48  |     
  49  |  
  50  |     // Transactions tab
  51  |     this.transactionheading = page.getByText('Platform Transaction History');
  52  |     this.searchinvoice = page.getByPlaceholder(/Search invoice/i);
  53  |     this.statusfilter = page.locator('select').filter({ hasText: 'All Statuses' });
  54  |     this.gatewayfilter = page.locator('select').filter({ hasText: 'All Gateways' });
  55  |     this.notransactions = page.getByText('No transactions recorded yet'); 
  56  |     this.pagecontent = page.locator('//div[@class=\'py-12 text-center rounded-xl bg-slate-50/50 border border-dashed border-slate-200\']'); // Locator for the entire page content
  57  |     
  58  |     }  
  59  | 
  60  |     async verifysubscriptionbilling(){
  61  |         await this.subscriptionbilling.click()
  62  |     }
  63  | 
  64  | async refreshsubscriptionpage(){
  65  |     await this.refreshbutton.click()    
  66  | }
  67  | async clicknewsubscriptionplan(){
  68  |     await this.newsubscriptionplan.click()
  69  | }
  70  | async entersubscriptionplancode(plancode){
  71  |     await this.plancode.fill(plancode)
  72  | }
  73  | async entersubscriptiondisplayname(displayname){
  74  |     await this.displayname.fill(displayname)        
  75  | }
  76  | async entersubscriptionmonthlyprice(monthlyprice){
> 77  |     await this.monthlypice.fill(monthlyprice)   
      |                                    ^ Error: locator.click: Target page, context or browser has been closed
  78  | }
  79  | async entersubscriptioncurrency(currency){
  80  |     await this.currency.fill(currency)         
  81  | }
  82  | async clickcreateplanbutton(){
  83  |     await this.createplan.click()   
  84  | }
  85  | async clickeditplanbutton(){
  86  |     await this.editplan.click()   
  87  | }
  88  | async clicksavechangesbutton(){
  89  |     await this.savechanges.click()   
  90  | }
  91  | async clickdeleteplanbutton(){
  92  |     await this.deleteiconbutton.click()   
  93  | }
  94  | async clickdeleteconfirmbutton(){
  95  |     await this.deleteconfirmbutton.click()
  96  | }
  97  | async clickcancelbutton(){
  98  |     await this.cancelbutton.click()
  99  | }
  100 | async deletesubscriptionplan(){
  101 |     await this.deleteiconbutton.click()
  102 | 
  103 | 
  104 | }
  105 | 
  106 |   async clickbillingtab() {
  107 |     await this.billingtab.click();
  108 |   }
  109 |  
  110 |   async clicktransactionstab() {
  111 |     await this.transactionstab.click();
  112 |   }
  113 |  
  114 |   async entersearchinvoice(text) {
  115 |     await this.searchinvoice.fill(text);
  116 |   }
  117 |  
  118 |   async selectstatusfilter(label) {
  119 |     await this.statusfilter.selectOption({ label });
  120 |   }
  121 |  
  122 |   async selectgatewayfilter(label) {
  123 |     await this.gatewayfilter.selectOption({ label });
  124 |   }
  125 | 
  126 | }
```