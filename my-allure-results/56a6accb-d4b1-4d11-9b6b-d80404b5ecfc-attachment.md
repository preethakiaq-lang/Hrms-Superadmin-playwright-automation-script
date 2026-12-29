# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Subscription.feature.spec.js >> HRMS super Admin panel subscription management >> Verify Transactions and Invoices search and filters >> Example #1
- Location: .features-gen\features\Subscription.feature.spec.js:64:9

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.selectOption: Test timeout of 60000ms exceeded.
Call log:
  - waiting for locator('xpath=(//select[@class=\'px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg outline-none text-slate-700\'])[1]')
    - locator resolved to <select class="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg outline-none text-slate-700">…</select>
  - attempting select option action
    2 × waiting for element to be visible and enabled
      - did not find some options
    - retrying select option action
    - waiting 20ms
    2 × waiting for element to be visible and enabled
      - did not find some options
    - retrying select option action
      - waiting 100ms
    81 × waiting for element to be visible and enabled
       - did not find some options
     - retrying select option action
       - waiting 500ms
    - waiting for element to be visible and enabled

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
          - link "Global Dashboard" [ref=e52]:
            - /url: /dashboard
          - link "Tenant Management" [ref=e59]:
            - /url: /tenant
          - button "Users & Roles" [ref=e66] [cursor=pointer]
          - link "Subscription & Billing" [ref=e76]:
            - /url: /subscription_billing
          - link "Notification Templates" [ref=e82]:
            - /url: /notification_templates
          - link "Analytics & Reports" [ref=e87]:
            - /url: /analytics_reports
          - link "Support & Feedback" [ref=e91]:
            - /url: /support_feedback
        - generic [ref=e97]:
          - generic [ref=e98]: Services Online
          - generic [ref=e101]: 13/13
      - generic [ref=e103]:
        - generic [ref=e104]:
          - generic [ref=e105]:
            - heading "Subscription & Plan Management" [level=1] [ref=e106]
            - paragraph [ref=e111]: Configure subscription tiers, manage real-time billing transactions, and inspect platform telemetry
          - button "Refresh" [ref=e113] [cursor=pointer]
        - generic [ref=e119]:
          - button "Subscription Tiers & Features" [ref=e120] [cursor=pointer]
          - button "Billing & MRR Overview" [ref=e121] [cursor=pointer]
          - button "Transactions & Invoices" [ref=e122] [cursor=pointer]
        - generic [ref=e123]:
          - generic [ref=e124]:
            - generic [ref=e125]:
              - heading "Platform Transaction History" [level=2] [ref=e126]
              - paragraph [ref=e130]: Authoritative transaction audit log across all tenants, gateways, and checkout intents
            - generic [ref=e131]:
              - textbox "Search invoice or tenant..." [ref=e136]
              - combobox [ref=e137]:
                - option "All Statuses" [selected]
                - option "Success"
                - option "Pending"
                - option "Failed"
                - option "Refunded"
              - combobox [ref=e138]:
                - option "All Gateways" [selected]
                - option "Stripe"
                - option "Razorpay"
                - option "PayPal"
          - generic [ref=e139]:
            - paragraph [ref=e143]: No transactions recorded yet
            - paragraph [ref=e144]: Transactions will appear automatically as tenants subscribe or renew plans.
```

# Test source

```ts
  21  |         this.description=page.locator("//textarea[@placeholder='Summary of modules and capabilities provided']")
  22  |         this.successmessage =page.getByRole("alert").filter({hasText: /Subscription plan created successfully/,}).first()
  23  |         this.editplan = page.locator("(//button[@class='p-1 text-slate-400 hover:text-slate-700 rounded'])[1]")
  24  |         this.editplantext = page.locator("//h3[text()='Edit Subscription Plan']")
  25  |         this.savechanges = page.locator("//button[text()='Save Changes']")
  26  |         this.editsuccessmessage=page.getByRole("alert").filter({hasText: /Plan updated successfully/,}).first()
  27  |         this.deleteiconbutton=page.locator("(//button[@title='Delete Plan'])[1]")
  28  |         this.deleteconfirmbutton=page.locator("//button[text()='Delete']")
  29  |         this.cancelbutton=page.locator("//button[text()='Cancel']")
  30  |         this.editheading= page.locator("//h3[text()='Edit Subscription Plan']")
  31  |         this.deletesucess =page.getByRole("alert").filter({hasText: /Plan deleted successfully/,}).first()
  32  |        //
  33  |        this.billingtab = page.getByRole('button', { name: 'Billing & MRR Overview' });
  34  |        this.transactionstab = page.getByRole('button', { name: 'Transactions & Invoices' });
  35  |  
  36  |     // Billing & MRR tab
  37  |      this.revenueheading = page.getByText('Platform Recurring Revenue Telemetry');
  38  |     this.billingpagecontent=page.locator("//div[@class='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5']")
  39  |     
  40  |  
  41  |     // Transactions tab
  42  |     this.transactionheading = page.getByText('Platform Transaction History');
  43  |     this.searchinvoice = page.locator("(//input[@placeholder='Search invoice or tenant...'])[1]");
  44  |     this.statusfilter = page.locator("(//select[@class='px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg outline-none text-slate-700'])[1]");
  45  |     this.gatewayfilter = page.locator("(//select[@class='px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg outline-none text-slate-700'])[2]");
  46  |     this.notransactions = page.getByText('No transactions recorded yet'); 
  47  |     this.pagecontent = page.locator('//div[@class=\'py-12 text-center rounded-xl bg-slate-50/50 border border-dashed border-slate-200\']'); // Locator for the entire page content
  48  |     
  49  |     //this.statusfilter = page.getByRole('combobox').nth(0);
  50  | //this.gatewayfilter = page.getByRole('combobox').nth(1);
  51  |     }  
  52  | 
  53  |     async verifysubscriptionbilling(){
  54  |         await this.subscriptionbilling.click()
  55  |     }
  56  | 
  57  | async refreshsubscriptionpage(){
  58  |     await this.refreshbutton.click()    
  59  | }
  60  | async clicknewsubscriptionplan(){
  61  |     await this.newsubscriptionplan.click()
  62  | }
  63  | async entersubscriptionplancode(plancode){
  64  |     await this.plancode.clear()
  65  |     await this.plancode.fill(plancode)
  66  | }
  67  | async entersubscriptiondisplayname(displayname){
  68  |     await this.displayname.clear()
  69  |     await this.displayname.fill(displayname)        
  70  | }
  71  | async entersubscriptionmonthlyprice(monthlyprice){
  72  |     await this.monthlypice.clear()
  73  |     await this.monthlypice.fill(monthlyprice)   
  74  | }
  75  | async entersubscriptiondescription(description){
  76  |     await this.description.clear()
  77  |     await this.description.fill(description)   
  78  | }   
  79  | 
  80  | async entersubscriptioncurrency(currency){
  81  |     await this.currency.clear()
  82  |     await this.currency.fill(currency)         
  83  | }
  84  | async clickcreateplanbutton(){
  85  |     await this.createplan.click()   
  86  | }
  87  | async clickeditplanbutton(){
  88  |     await this.editplan.click()   
  89  | }
  90  | async clicksavechangesbutton(){
  91  |     await this.savechanges.click()   
  92  | }
  93  | async clickdeleteplanbutton(){
  94  |     await this.deleteiconbutton.click()   
  95  | }
  96  | async clickdeleteconfirmbutton(){
  97  |     await this.deleteconfirmbutton.click()
  98  | }
  99  | async clickcancelbutton(){
  100 |     await this.cancelbutton.click()
  101 | }
  102 | async deletesubscriptionplan(){
  103 |     await this.deleteiconbutton.click()
  104 | 
  105 | 
  106 | }
  107 | 
  108 |   async clickbillingtab() {
  109 |     await this.billingtab.click();
  110 |   }
  111 |  
  112 |   async clicktransactionstab() {
  113 |     await this.transactionstab.click();
  114 |   }
  115 |  
  116 |   async entersearchinvoice(searchinvoice) {
  117 |     await this.searchinvoice.fill(searchinvoice);
  118 |   }
  119 |  
  120 |   async selectstatusfilter(statusfilter) {
> 121 |     await this.statusfilter.selectOption({ label:statusfilter });
      |                             ^ Error: locator.selectOption: Test timeout of 60000ms exceeded.
  122 |   }
  123 |  
  124 |   async selectgatewayfilter(gatewayfilter) {
  125 |     await this.gatewayfilter.selectOption({ label:gatewayfilter });
  126 |   }
  127 | 
  128 | }
```