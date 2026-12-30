# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Subscription.feature.spec.js >> HRMS super Admin panel subscription management >> Verify Transactions and Invoices search and filters >> Example #1
- Location: .features-gen\features\Subscription.feature.spec.js:72:9

# Error details

```
Error: locator.fill: value: expected string, got number
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - region "Notifications Alt+T":
    - alert [ref=e4]:
      - text: Welcome back, Super Admin!
      - button "close" [ref=e8] [cursor=pointer]
      - progressbar "notification timer" [ref=e13]
  - generic [ref=e14]:
    - navigation [ref=e15]:
      - generic [ref=e16]:
        - generic [ref=e17]:
          - button "Toggle Sidebar" [ref=e18] [cursor=pointer]
          - generic [ref=e20]:
            - generic [ref=e21]: HRMS
            - generic [ref=e22]: Platform Super Admin
        - textbox "Search tenants, subscriptions, modules..." [ref=e27]
        - generic [ref=e28]:
          - generic [ref=e29]: Cluster Healthy
          - button "Notifications" [ref=e32] [cursor=pointer]
          - button "S superadmin@hrms.com Root Administrator" [ref=e37] [cursor=pointer]:
            - generic [ref=e38]: S
            - generic [ref=e39]:
              - generic [ref=e40]: superadmin@hrms.com
              - generic [ref=e41]: Root Administrator
    - generic [ref=e44]:
      - complementary [ref=e46]:
        - generic [ref=e47]:
          - generic [ref=e53]:
            - generic [ref=e54]: Super Admin
            - generic [ref=e55]: Platform Console
          - textbox "Search navigation..." [ref=e61]
        - generic [ref=e62]:
          - link "Global Dashboard" [ref=e63] [cursor=pointer]:
            - /url: /dashboard
          - link "Tenant Management" [ref=e70] [cursor=pointer]:
            - /url: /tenant
          - button "Users & Roles" [ref=e77] [cursor=pointer]
          - link "Subscription & Billing" [ref=e87] [cursor=pointer]:
            - /url: /subscription_billing
          - link "Notification Templates" [ref=e93] [cursor=pointer]:
            - /url: /notification_templates
          - link "Analytics & Reports" [ref=e98] [cursor=pointer]:
            - /url: /analytics_reports
          - link "Support & Feedback" [ref=e102] [cursor=pointer]:
            - /url: /support_feedback
        - generic [ref=e108]:
          - generic [ref=e109]: Services Online
          - generic [ref=e112]: 13/13
      - generic [ref=e114]:
        - generic [ref=e115]:
          - generic [ref=e116]:
            - heading "Subscription & Plan Management" [level=1] [ref=e117]
            - paragraph [ref=e122]: Configure subscription tiers, manage real-time billing transactions, and inspect platform telemetry
          - button "Refresh" [disabled] [ref=e124] [cursor=pointer]
        - generic [ref=e130]:
          - button "Subscription Tiers & Features" [ref=e131] [cursor=pointer]
          - button "Billing & MRR Overview" [ref=e132] [cursor=pointer]
          - button "Transactions & Invoices" [active] [ref=e133] [cursor=pointer]
        - generic [ref=e134]:
          - generic [ref=e135]:
            - generic [ref=e136]:
              - heading "Platform Transaction History" [level=2] [ref=e137]
              - paragraph [ref=e141]: Authoritative transaction audit log across all tenants, gateways, and checkout intents
            - generic [ref=e142]:
              - textbox "Search invoice or tenant..." [ref=e147]
              - combobox [ref=e148]:
                - option "All Statuses" [selected]
                - option "Success"
                - option "Pending"
                - option "Failed"
                - option "Refunded"
              - combobox [ref=e149]:
                - option "All Gateways" [selected]
                - option "Stripe"
                - option "Razorpay"
                - option "PayPal"
          - generic [ref=e150]:
            - paragraph [ref=e154]: No transactions recorded yet
            - paragraph [ref=e155]: Transactions will appear automatically as tenants subscribe or renew plans.
```

# Test source

```ts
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
  38  |      this.gatewaysync = page.getByText('Live Gateway Sync');
  39  |      this.billingcardmrr = page.getByText('MRR').locator('xpath=following-sibling::h3');
  40  |      this.billingcardarr = page.getByText('ARR').locator('xpath=following-sibling::h3');
  41  |      this.billingcardpaymentsuccessrate = page.getByText('Payment Success Rate').locator('xpath=following-sibling::h3');
  42  |      this.billingcardtotaltransactions = page.getByText('Total Transactions').locator('xpath=following-sibling::h3');
  43  |      this.billingcardrefundedtransactions = page.getByText('Refunded Transactions').locator('xpath=following-sibling::h3');
  44  |      this.billingcardfailedtransactions = page.getByText('Failed Transactions').locator('xpath=following-sibling::h3');
  45  |      this.billingcardtotalrevenue = page.getByText('Total Revenue').locator('xpath=following-sibling::h3');
  46  |      this.billingcardtotalrefunds = page.getByText('Total Refunds').locator('xpath=following-sibling::h3');
  47  |      this.billingcardtotalfailed = page.getByText('Total Failed').locator('xpath=following-sibling::h3');
  48  |      this.billingcardtotalgateways = page.getByText('Total Gateways').locator('xpath=following-sibling::h3');
  49  |     
  50  |  
  51  |     // Transactions tab
  52  |     this.transactionheading = page.getByText('Platform Transaction History');
  53  |     this.searchinvoice = page.locator("//input[@placeholder='Search invoice or tenant...']");
  54  |     this.statusfilter = page.locator("//select[@class='px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg outline-none text-slate-700']")[1];
  55  |     this.gatewayfilter = page.locator("//select[@class='px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg outline-none text-slate-700']")[2];
  56  |     this.notransactions = page.getByText('No transactions recorded yet'); 
  57  |     this.pagecontent = page.locator('//div[@class=\'py-12 text-center rounded-xl bg-slate-50/50 border border-dashed border-slate-200\']'); // Locator for the entire page content
  58  |     
  59  |     }  
  60  | 
  61  |     async verifysubscriptionbilling(){
  62  |         await this.subscriptionbilling.click()
  63  |     }
  64  | 
  65  | async refreshsubscriptionpage(){
  66  |     await this.refreshbutton.click()    
  67  | }
  68  | async clicknewsubscriptionplan(){
  69  |     await this.newsubscriptionplan.click()
  70  | }
  71  | async entersubscriptionplancode(plancode){
  72  |     await this.plancode.clear()
  73  |     await this.plancode.fill(plancode)
  74  | }
  75  | async entersubscriptiondisplayname(displayname){
  76  |     await this.displayname.clear()
  77  |     await this.displayname.fill(displayname)        
  78  | }
  79  | async entersubscriptionmonthlyprice(monthlyprice){
  80  |     await this.monthlypice.clear()
  81  |     await this.monthlypice.fill(monthlyprice)   
  82  | }
  83  | async entersubscriptiondescription(description){
  84  |     await this.description.clear()
  85  |     await this.description.fill(description)   
  86  | }   
  87  | 
  88  | async entersubscriptioncurrency(currency){
  89  |     await this.currency.clear()
  90  |     await this.currency.fill(currency)         
  91  | }
  92  | async clickcreateplanbutton(){
  93  |     await this.createplan.click()   
  94  | }
  95  | async clickeditplanbutton(){
  96  |     await this.editplan.click()   
  97  | }
  98  | async clicksavechangesbutton(){
  99  |     await this.savechanges.click()   
  100 | }
  101 | async clickdeleteplanbutton(){
  102 |     await this.deleteiconbutton.click()   
  103 | }
  104 | async clickdeleteconfirmbutton(){
  105 |     await this.deleteconfirmbutton.click()
  106 | }
  107 | async clickcancelbutton(){
  108 |     await this.cancelbutton.click()
  109 | }
  110 | async deletesubscriptionplan(){
  111 |     await this.deleteiconbutton.click()
  112 | 
  113 | 
  114 | }
  115 | 
  116 |   async clickbillingtab() {
  117 |     await this.billingtab.click();
  118 |   }
  119 |  
  120 |   async clicktransactionstab() {
  121 |     await this.transactionstab.click();
  122 |   }
  123 |  
  124 |   async entersearchinvoice(text) {
> 125 |     await this.searchinvoice.fill(text);
      |                              ^ Error: locator.fill: value: expected string, got number
  126 |   }
  127 |  
  128 |   async selectstatusfilter(label) {
  129 |     await this.statusfilter.selectOption({ label });
  130 |   }
  131 |  
  132 |   async selectgatewayfilter(label) {
  133 |     await this.gatewayfilter.selectOption({ label });
  134 |   }
  135 | 
  136 | }
```