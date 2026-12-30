# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Subscription.feature.spec.js >> HRMS super Admin panel subscription management >> Verify Transactions and Invoices search and filters >> Example #1
- Location: .features-gen\features\Subscription.feature.spec.js:63:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('//div[@class=\'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5\']')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('//div[@class=\'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5\']') with timeout 5000ms
  - waiting for locator('//div[@class=\'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5\']')

```

```yaml
- region "Notifications Alt+T"
- navigation:
  - button "Toggle Sidebar"
  - text: HRMS Platform Super Admin
  - textbox "Search tenants, subscriptions, modules..."
  - text: Cluster Healthy
  - button "Notifications"
  - button "S superadmin@hrms.com Root Administrator"
- complementary:
  - text: Super Admin Platform Console
  - textbox "Search navigation..."
  - link "Global Dashboard":
    - /url: /dashboard
  - link "Tenant Management":
    - /url: /tenant
  - button "Users & Roles"
  - link "Subscription & Billing":
    - /url: /subscription_billing
  - link "Notification Templates":
    - /url: /notification_templates
  - link "Analytics & Reports":
    - /url: /analytics_reports
  - link "Support & Feedback":
    - /url: /support_feedback
  - text: Services Online 13/13
- heading "Subscription & Plan Management" [level=1]
- paragraph: Configure subscription tiers, manage real-time billing transactions, and inspect platform telemetry
- button "Refresh"
- button "Subscription Tiers & Features"
- button "Billing & MRR Overview"
- button "Transactions & Invoices"
- heading "Platform Transaction History" [level=2]
- paragraph: Authoritative transaction audit log across all tenants, gateways, and checkout intents
- textbox "Search invoice or tenant..."
- combobox:
  - option "All Statuses" [selected]
  - option "Success"
  - option "Pending"
  - option "Failed"
  - option "Refunded"
- combobox:
  - option "All Gateways" [selected]
  - option "Stripe"
  - option "Razorpay"
  - option "PayPal"
- paragraph: No transactions recorded yet
- paragraph: Transactions will appear automatically as tenants subscribe or renew plans.
```

# Test source

```ts
  60  | 
  61  | When('user enters the Descriptionname {string}', async ({}, Descriptionname) => {
  62  |   await subscriptionpage.entersubscriptiondescription(Descriptionname);
  63  |  
  64  | });
  65  | 
  66  | Then('user validates the subscription created with status {string}', async ({}, status) => {
  67  |   await subscriptionpage.clickcreateplanbutton();
  68  |   if(status=="failure"){
  69  |     const validationmessage = await subscriptionpage.plancode.evaluate((el) => el.validationMessage);
  70  |     console.log("Validation Message:", validationmessage);
  71  |     expect(validationmessage).toBe("Please fill out this field.");
  72  |   }
  73  |   else{
  74  |     await expect(subscriptionpage.successmessage).toBeVisible();
  75  |     const successmessage = await subscriptionpage.successmessage.textContent();
  76  |     console.log("Success Message:", successmessage);
  77  |   }
  78  | 
  79  | });
  80  | 
  81  | Given('user clicks edit button and validates the subscription edit page content', async ({}) => {
  82  |   await subscriptionpage.clickeditplanbutton()
  83  |   await expect(subscriptionpage.editheading).toBeVisible();
  84  |   const subscriptioneditpageheader = await subscriptionpage.editheading.textContent();
  85  |   console.log("Subscription Creation Page Content:", subscriptioneditpageheader);
  86  | 
  87  | });
  88  | 
  89  | Then('user validates the subscription updated with status {string}', async ({}, arg) => {
  90  |   await subscriptionpage.clicksavechangesbutton();
  91  |     await expect(subscriptionpage.editsuccessmessage).toBeVisible();
  92  |     const successmessage = await subscriptionpage.editsuccessmessage.textContent();
  93  |     console.log("Success Message:", successmessage);
  94  | 
  95  | });
  96  | 
  97  | When('user clicks delete button and validates the subscription delete confirmation message', async ({}) => {
  98  |  await subscriptionpage.clickdeleteplanbutton()
  99  | });
  100 | 
  101 | When('user cancel the  delete message subscription plan', async ({}) => {
  102 |     await subscriptionpage.clickcancelbutton()
  103 |  
  104 | });
  105 | 
  106 | When('user clicks on the confirm delete button and validates the subscription deleted confirmation message', async ({}) => {
  107 |   await subscriptionpage.clickdeleteplanbutton()
  108 |   await subscriptionpage.clickdeleteconfirmbutton()
  109 | });
  110 | 
  111 | Then('user validates the subscription deleted with status {string}', async ({}, arg) => {
  112 |  await expect(subscriptionpage.deletesucess).toBeVisible();
  113 |     const successmessage = await subscriptionpage.deletesucess.textContent();
  114 |     console.log("Success Message:", successmessage);
  115 | });
  116 | 
  117 | When('user clicks the Billing & MRR Overview tab', async ({}) => {
  118 |   await subscriptionpage.clickbillingtab()
  119 | });
  120 | 
  121 | Then('user validates the revenue telemetry section', async ({}) => {
  122 |   await expect(subscriptionpage.revenueheading).toBeVisible();
  123 |   const revenueheading = await subscriptionpage.revenueheading.textContent();
  124 |   console.log("Revenue Telemetry Section Heading:", revenueheading);
  125 | });
  126 | 
  127 | 
  128 | 
  129 | When('user clicks the Transactions & Invoices tab', async ({}) => {
  130 |   await subscriptionpage.clicktransactionstab();
  131 | });
  132 | 
  133 | Then('user validates the transaction history section', async ({}) => {
  134 |  await expect(subscriptionpage.transactionheading).toBeVisible();
  135 |   const transactionheading = await subscriptionpage.transactionheading.textContent();
  136 |   console.log("Transaction History Section Heading:", transactionheading);
  137 | });
  138 | 
  139 | Then('user validates the empty transaction message', async ({}) => {
  140 |   await expect(subscriptionpage.notransactions).toBeVisible();
  141 |   const notransactionsmessage = await subscriptionpage.notransactions.textContent();
  142 |   console.log("Empty Transaction Message:", notransactionsmessage);
  143 | });
  144 | 
  145 | When('user searches the transaction INV-{int}  {string}', async ({}, searchinvoice, arg1) => {
  146 |   //await subscriptionpage.entersearchinvoice(searchinvoice);
  147 |   //await expect(subscriptionpage.searchinvoice).toHaveValue(searchinvoice);
  148 |  //const searchinvoicevalue = await subscriptionpage.searchinvoice.inputValue();
  149 |   //console.log("Searched Invoice Value:", searchinvoicevalue);
  150 | });
  151 | 
  152 | When('user searches the transaction  {string}', async ({}, statusfilter) => {
  153 |  //await subscriptionpage.selectstatusfilter(statusfilter);
  154 |   //const expectedstatusfilter = await subscriptionpage.statusfilterdropdown.textContent();
  155 |   //const actualstatusfilter = await subscriptionpage.pagecontent.textContent();
  156 | });
  157 | 
  158 | 
  159 | When('user selects every status filter option {string}', async ({}, statusfilter) => {
> 160 |   //await subscriptionpage.selectstatusfilter(statusfilter);
      |                                                                            ^ Error: expect(locator).toBeVisible() failed
  161 |   //const actualstatusfilter = await subscriptionpage.pagecontent.textContent();
  162 |   //console.log("Selected Status Filter Option:", statusfilter);
  163 |   //console.log("Actual Page Content:", actualstatusfilter);
  164 |  // if (actualstatusfilter?.includes("No transactions")) {
  165 |    // console.log("No transactions available for this status filter.");
  166 |  // }   
  167 |  // else {
  168 |    // console.log("Status filter content displayed successfully.");
  169 |   //} 
  170 |  
  171 | });
  172 | 
  173 | 
  174 | When('user selects every gateway filter option {string}', async ({}, gatewayfilter) => {
  175 |  // await subscriptionpage.selectgatewayfilter(gatewayfilter);
  176 | 
  177 |    // const actualgatewayfilter = await subscriptionpage.pagecontent.textContent();
  178 | 
  179 |     //console.log("Selected Gateway Filter Option:", gatewayfilter);
  180 |     //console.log("Actual Page Content:", actualgatewayfilter);
  181 | 
  182 |     //if (actualgatewayfilter?.includes("No transactions")) {
  183 |     //    console.log("No transactions available for this gateway filter.");
  184 |    // } else {
  185 |     //    console.log("Gateway filter content displayed successfully.");
  186 |     //}
  187 | });
  188 | 
  189 | When('user clicks the refresh button', async ({}) => {
  190 |   await subscriptionpage.refreshsubscriptionpage();
  191 | });
  192 |   
  193 | 
  194 | 
  195 | When('user validates the transaction history with status {string}', async ({}, arg) => {
  196 |   await expect(subscriptionpage.billingpagecontent).toBeVisible();
  197 |   const subscriptionpagedetails = await subscriptionpage.billingpagecontent.allTextContents();
  198 |   console.log(subscriptionpagedetails.join('\n'));
  199 | })
```