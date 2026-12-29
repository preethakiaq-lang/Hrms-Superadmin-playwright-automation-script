# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Subscription.feature.spec.js >> HRMS super Admin panel subscription management >> Verify subscription page content delete option
- Location: .features-gen\features\Subscription.feature.spec.js:63:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('alert').filter({ hasText: /Plan deleted successfullyy/ }).first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('alert').filter({ hasText: /Plan deleted successfullyy/ }).first() with timeout 5000ms
  - waiting for getByRole('alert').filter({ hasText: /Plan deleted successfullyy/ }).first()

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
- button "New Subscription Plan"
- button "Subscription Tiers & Features"
- button "Billing & MRR Overview"
- button "Transactions & Invoices"
- text: ASCSACASC
- button "Edit Plan"
- button "Delete Plan"
- heading "ASCSACASC" [level=3]
- paragraph: Core HR plan
- text: $0.00 / USD month Features & Limits Default standard access Version 1 Active CXCDDCV
- button "Edit Plan"
- button "Delete Plan"
- heading "CXCDDCV" [level=3]
- paragraph: Core HR plan
- text: $0.00 / USD month Features & Limits Default standard access Version 1 Active VHMBH
- button "Edit Plan"
- button "Delete Plan"
- heading "VHMBH" [level=3]
- paragraph: Core HR plan
- text: $0.00 / USD month Features & Limits Default standard access Version 1 Active STARTER
- button "Edit Plan"
- button "Delete Plan"
- heading "Starter Tier" [level=3]
- paragraph: Essential HR, time, attendance, shifts, and asset tracking for growing teams
- text: $29.00 / USD month Features & Limits DEPARTMENT MANAGEMENT 1 ATTENDANCE TRACKING 1 TIMESHEET MANAGEMENT 1 SHIFT MANAGEMENT 1 LEAVE MANAGEMENT 1 TICKET HELPDESK 1 + 7 additional features Version 1 Active PROFESSIONAL
- button "Edit Plan"
- button "Delete Plan"
- heading "Professional Tier" [level=3]
- paragraph: Complete HRMS suite with Payroll, Performance Appraisals, Training, and Analytics
- text: $99.00 / USD month Features & Limits ANALYTICS REPORTS 1 AUDIT LOGS 1 CUSTOM ROLES 1 MAX EMPLOYEES 100 STORAGE LIMIT GB 50 MAX DEPARTMENTS 25 + 12 additional features Version 1 Active PLAN002
- button "Edit Plan"
- button "Delete Plan"
- heading "PLAN002" [level=3]
- paragraph: Core HR plan
- text: $100.00 / USD month Features & Limits Default standard access Version 1 Active PLAN001
- button "Edit Plan"
- button "Delete Plan"
- heading "PLAN001" [level=3]
- paragraph: Core HR plan
- text: $100.00 / USD month Features & Limits Default standard access Version 1 Active ENTERPRISE
- button "Edit Plan"
- button "Delete Plan"
- heading "Enterprise Tier" [level=3]
- paragraph: Uncapped enterprise edition with ATS Recruitment, Grievances, Exits, API & SSO
- text: $299.00 / USD month Features & Limits LEAVE MANAGEMENT 1 PAYROLL MANAGEMENT 1 RECRUITMENT MANAGEMENT 1 PERFORMANCE MANAGEMENT 1 TRAINING MANAGEMENT 1 GRIEVANCE MANAGEMENT 1 + 17 additional features Version 1 Active
```

# Test source

```ts
  18  |   console.log("Subscription Page Content:", subscriptionpageheading);
  19  | });
  20  | 
  21  | Then('user validates the subscription page content', async ({}) => {
  22  |   await expect(subscriptionpage.subscriptionpagedetails).toBeVisible();
  23  |   const subscriptionpagecontent = await subscriptionpage.subscriptionpagedetails.allTextContents();
  24  |    console.log(subscriptionpagecontent.join('\n'));
  25  |   //console.log("Subscription Page Content:", subscriptionpagecontent);
  26  | });
  27  | 
  28  | When('user clicks the refresh button and validates the subscription page content', async ({}) => {
  29  |   await subscriptionpage.refreshsubscriptionpage();
  30  |   await expect(subscriptionpage.subscriptionpagedetails).toBeVisible();
  31  |   const subscriptionpagedetails = await subscriptionpage.subscriptionpagedetails.allTextContents();
  32  |   console.log(subscriptionpagedetails.join('\n'));
  33  |   //console.log("Subscription Page Content:", subscriptionpagedetails);
  34  | });
  35  | 
  36  | When('use clicks New subscription button and validates the subscription creation page content', async ({}) => {
  37  |   await subscriptionpage.clicknewsubscriptionplan();
  38  |   await expect(subscriptionpage.newsubscriptionpageheader).toBeVisible();
  39  |   const subscriptioncreationpageheader = await subscriptionpage.newsubscriptionpageheader.textContent();
  40  |   console.log("Subscription Creation Page Content:", subscriptioncreationpageheader);
  41  | });
  42  | 
  43  | 
  44  | When('user enters the subscription plancode {string}', async ({}, plancode) => {
  45  |   await subscriptionpage.entersubscriptionplancode(plancode);
  46  | });
  47  | 
  48  | When('user enters the Displayname {string}', async ({}, Displayname) => {
  49  |   await subscriptionpage.entersubscriptiondisplayname(Displayname);
  50  | });
  51  | 
  52  | When('user enters the monthly price {string}', async ({}, monthlyprice) => {
  53  |   await subscriptionpage.entersubscriptionmonthlyprice(monthlyprice);
  54  | });
  55  | 
  56  | When('user enters the currency {string}', async ({}, currency) => {
  57  |   await subscriptionpage.entersubscriptioncurrency(currency);
  58  | });
  59  | 
  60  | When('user enters the Descriptionname {string}', async ({}, Descriptionname) => {
  61  |   await subscriptionpage.entersubscriptiondescription(Descriptionname);
  62  |  // await subscriptionpage.entersubscriptiondescription(Descriptionname);
  63  | });
  64  | 
  65  | Then('user validates the subscription created with status {string}', async ({}, status) => {
  66  |   await subscriptionpage.clickcreateplanbutton();
  67  |   if(status=="failure"){
  68  |     const validationmessage = await subscriptionpage.plancode.evaluate((el) => el.validationMessage);
  69  |     console.log("Validation Message:", validationmessage);
  70  |     expect(validationmessage).toBe("Please fill out this field.");
  71  |   }
  72  |   else{
  73  |     await expect(subscriptionpage.successmessage).toBeVisible();
  74  |     const successmessage = await subscriptionpage.successmessage.textContent();
  75  |     console.log("Success Message:", successmessage);
  76  |   }
  77  | 
  78  | });
  79  | 
  80  | Given('user clicks edit button and validates the subscription edit page content', async ({}) => {
  81  |   await subscriptionpage.clickeditplanbutton()
  82  |   await expect(subscriptionpage.editheading).toBeVisible();
  83  |   const subscriptioneditpageheader = await subscriptionpage.editheading.textContent();
  84  |   console.log("Subscription Creation Page Content:", subscriptioneditpageheader);
  85  | 
  86  | });
  87  | 
  88  | Then('user validates the subscription updated with status {string}', async ({}, arg) => {
  89  |   await subscriptionpage.clicksavechangesbutton();
  90  |   if(status=="failure"){
  91  |     const validationmessage = await subscriptionpage.plancode.evaluate((el) => el.validationMessage);
  92  |     console.log("Validation Message:", validationmessage);
  93  |     expect(validationmessage).toBe("Please fill out this field.");
  94  |   }
  95  |   else{
  96  |     await expect(subscriptionpage.editsuccessmessage).toBeVisible();
  97  |     const successmessage = await subscriptionpage.editsuccessmessage.textContent();
  98  |     console.log("Success Message:", successmessage);
  99  |   }
  100 | 
  101 | });
  102 | 
  103 | When('user clicks delete button and validates the subscription delete confirmation message', async ({}) => {
  104 |  await subscriptionpage.clickdeleteplanbutton()
  105 | });
  106 | 
  107 | When('user cancel the  delete message subscription plan', async ({}) => {
  108 |     await subscriptionpage.clickcancelbutton()
  109 |  
  110 | });
  111 | 
  112 | When('user clicks on the confirm delete button and validates the subscription deleted confirmation message', async ({}) => {
  113 |   await subscriptionpage.clickdeleteplanbutton()
  114 |   await subscriptionpage.clickdeleteconfirmbutton()
  115 | });
  116 | 
  117 | Then('user validates the subscription deleted with status {string}', async ({}, arg) => {
> 118 |  await expect(subscriptionpage.deletesucess).toBeVisible();
      |                                              ^ Error: expect(locator).toBeVisible() failed
  119 |     const successmessage = await subscriptionpage.deletesucess.textContent();
  120 |     console.log("Success Message:", successmessage);
  121 | });
  122 | 
  123 | When('user clicks the Billing & MRR Overview tab', async ({}) => {
  124 |   await subscriptionpage.clickbillingtab()
  125 | });
  126 | 
  127 | Then('user validates the revenue telemetry section', async ({}) => {
  128 |   await expect(subscriptionpage.revenueheading).toBeVisible();
  129 |   const revenueheading = await subscriptionpage.revenueheading.textContent();
  130 |   console.log("Revenue Telemetry Section Heading:", revenueheading);
  131 | });
  132 | 
  133 | Then('user validates the billing card Monthly Recurring Revenue \\(MRR)', async ({}) => {
  134 |   await expect(subscriptionpage.billingcardmrr).toBeVisible();
  135 |   const billingcardmrr = await subscriptionpage.billingcardmrr.textContent();
  136 |   console.log("Billing Card Monthly Recurring Revenue (MRR):", billingcardmrr);
  137 | });
  138 | 
  139 | Then('user validates the billing card Annualized Run-Rate \\(ARR)', async ({}) => {
  140 |   await expect(subscriptionpage.billingcardarr).toBeVisible();
  141 |   const billingcardarr = await subscriptionpage.billingcardarr.textContent();
  142 |   console.log("Billing Card Annualized Run-Rate (ARR):", billingcardarr);
  143 | });
  144 | 
  145 | Then('user validates the billing card Active Paying Organizations', async ({}) => {
  146 |   await expect(subscriptionpage.billingcardactivepayingorgs).toBeVisible();
  147 |   const billingcardactivepayingorgs = await subscriptionpage.billingcardactivepayingorgs.textContent();
  148 |   console.log("Billing Card Active Paying Organizations:", billingcardactivepayingorgs);
  149 | });
  150 | 
  151 | Then('user validates the billing card Payment Success Rate', async ({}) => {
  152 |   await expect(subscriptionpage.billingcardpaymentsuccessrate).toBeVisible();
  153 |   const billingcardpaymentsuccessrate = await subscriptionpage.billingcardpaymentsuccessrate.textContent();
  154 |   console.log("Billing Card Payment Success Rate:", billingcardpaymentsuccessrate);
  155 | });
  156 | 
  157 | Then('user validates the billing card Total Lifetime Revenue', async ({}) => {
  158 |   await expect(subscriptionpage.billingcardtotallifetimerevenue).toBeVisible();
  159 |   const billingcardtotallifetimerevenue = await subscriptionpage.billingcardtotallifetimerevenue.textContent();
  160 |   console.log("Billing Card Total Lifetime Revenue:", billingcardtotallifetimerevenue);
  161 | });
  162 | 
  163 | Then('user validates the billing card Total Transactions', async ({}) => {
  164 |   await expect(subscriptionpage.billingcardtotaltransactions).toBeVisible();
  165 |   const billingcardtotaltransactions = await subscriptionpage.billingcardtotaltransactions.textContent();
  166 |   console.log("Billing Card Total Transactions:", billingcardtotaltransactions);
  167 | });
  168 | 
  169 | Then('user validates the billing card Refunded Transactions', async ({}) => {
  170 |   await expect(subscriptionpage.billingcardrefundedtransactions).toBeVisible();
  171 |   const billingcardrefundedtransactions = await subscriptionpage.billingcardrefundedtransactions.textContent();
  172 |   console.log("Billing Card Refunded Transactions:", billingcardrefundedtransactions);
  173 | });
  174 | 
  175 | Then('user validates ARR is {int} times MRR', async ({}, arg) => {
  176 |  await expect(subscriptionpage.billingcardarr).toBeVisible();
  177 |   const billingcardarr = await subscriptionpage.billingcardarr.textContent();
  178 |   const billingcardmrr = await subscriptionpage.billingcardmrr.textContent();
  179 |   const arrValue = parseFloat(billingcardarr.replace(/[^0-9.-]+/g, ""));
  180 |   const mrrValue = parseFloat(billingcardmrr.replace(/[^0-9.-]+/g, ""));
  181 |   console.log("ARR Value:", arrValue);
  182 |   console.log("MRR Value:", mrrValue);
  183 |   expect(arrValue).toBeCloseTo(mrrValue * 12, 2);
  184 | });
  185 | 
  186 | Then('user validates the payment success rate is between {int} and {int}', async ({}, arg, arg1) => {
  187 |   await expect(subscriptionpage.billingcardpaymentsuccessrate).toBeVisible();
  188 |   const billingcardpaymentsuccessrate = await subscriptionpage.billingcardpaymentsuccessrate.textContent();
  189 |   const paymentSuccessRateValue = parseFloat(billingcardpaymentsuccessrate.replace(/[^0-9.-]+/g, ""));
  190 |   console.log("Payment Success Rate Value:", paymentSuccessRateValue);
  191 |   expect(paymentSuccessRateValue).toBeGreaterThanOrEqual(arg);
  192 |   expect(paymentSuccessRateValue).toBeLessThanOrEqual(arg1);
  193 | });
  194 | 
  195 | When('user clicks the Transactions & Invoices tab', async ({}) => {
  196 |   await subscriptionpage.clicktransactionstab();
  197 | });
  198 | 
  199 | Then('user validates the transaction history section', async ({}) => {
  200 |  await expect(subscriptionpage.transactionheading).toBeVisible();
  201 |   const transactionheading = await subscriptionpage.transactionheading.textContent();
  202 |   console.log("Transaction History Section Heading:", transactionheading);
  203 | });
  204 | 
  205 | Then('user validates the empty transaction message', async ({}) => {
  206 |   await expect(subscriptionpage.notransactions).toBeVisible();
  207 |   const notransactionsmessage = await subscriptionpage.notransactions.textContent();
  208 |   console.log("Empty Transaction Message:", notransactionsmessage);
  209 | });
  210 | 
  211 | When('user searches the transaction INV-{int}  {string}', async ({}, searchinvoice, arg1) => {
  212 |   await subscriptionpage.entersearchinvoice(searchinvoice);
  213 |   await expect(subscriptionpage.searchinvoice).toHaveValue(searchinvoice);
  214 |  const searchinvoicevalue = await subscriptionpage.searchinvoice.inputValue();
  215 |   console.log("Searched Invoice Value:", searchinvoicevalue);
  216 | });
  217 | 
  218 | When('user selects every status filter option {string}', async ({}, statusfilter) => {
```