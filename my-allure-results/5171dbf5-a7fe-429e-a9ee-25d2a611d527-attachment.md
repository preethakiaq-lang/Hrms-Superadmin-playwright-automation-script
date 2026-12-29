# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Subscription.feature.spec.js >> HRMS super Admin panel subscription management >> Verify subscription page content delete option
- Location: .features-gen\features\Subscription.feature.spec.js:49:7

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
- region "Notifications Alt+T":
  - img
  - text: Plan deleted successfully
  - button "close"
  - progressbar "notification timer"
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
- text: VHMBH
- button "Edit Plan"
- button "Delete Plan"
- heading "VHMBH" [level=3]
- paragraph: Core HR plan
- text: $0.00 / USD month Features & Limits Default standard access Version 1 Active STARTER
- button "Edit Plan"
- button "Delete Plan"
- heading "Starter Tier" [level=3]
- paragraph: Essential HR, time, attendance, shifts, and asset tracking for growing teams
- text: $29.00 / USD month Features & Limits MAX CUSTOM ROLES 3 EMPLOYEE MANAGEMENT 1 MAX DEPARTMENTS 10 DEPARTMENT MANAGEMENT 1 ATTENDANCE TRACKING 1 TIMESHEET MANAGEMENT 1 + 7 additional features Version 1 Active PROFESSIONAL
- button "Edit Plan"
- button "Delete Plan"
- heading "Professional Tier" [level=3]
- paragraph: Complete HRMS suite with Payroll, Performance Appraisals, Training, and Analytics
- text: $99.00 / USD month Features & Limits TICKET HELPDESK 1 ASSET MANAGEMENT 1 ANALYTICS REPORTS 1 AUDIT LOGS 1 CUSTOM ROLES 1 MAX EMPLOYEES 100 + 12 additional features Version 1 Active PLAN001
- button "Edit Plan"
- button "Delete Plan"
- heading "PLAN001" [level=3]
- paragraph: Core HR plan
- text: $100.00 / USD month Features & Limits Default standard access Version 1 Active PLAN002
- button "Edit Plan"
- button "Delete Plan"
- heading "PLAN002" [level=3]
- paragraph: Core HR plan
- text: $100.00 / USD month Features & Limits Default standard access Version 1 Active ENTERPRISE
- button "Edit Plan"
- button "Delete Plan"
- heading "Enterprise Tier" [level=3]
- paragraph: Uncapped enterprise edition with ATS Recruitment, Grievances, Exits, API & SSO
- text: $299.00 / USD month Features & Limits TIMESHEET MANAGEMENT 1 SHIFT MANAGEMENT 1 LEAVE MANAGEMENT 1 PAYROLL MANAGEMENT 1 RECRUITMENT MANAGEMENT 1 PERFORMANCE MANAGEMENT 1 + 17 additional features Version 1 Active
```

# Test source

```ts
  1   | import { createBdd } from "playwright-bdd";
  2   | import { expect } from "allure-playwright";
  3   | import { Subscriptionpage } from "../pages/Subscriptionpage.js";
  4   | const { Given, When, Then, Before } = createBdd();
  5   | 
  6   | /** @type {Subscriptionpage} */
  7   | let subscriptionpage;
  8   | 
  9   | Before(async ({ page }) => {
  10  |   subscriptionpage = new Subscriptionpage(page);
  11  | });
  12  | 
  13  | 
  14  | When('user navigates to subscription page', async ({}) => {
  15  |   await subscriptionpage.verifysubscriptionbilling();
  16  |   await expect(subscriptionpage.subscriptionheading).toBeVisible();
  17  |   const subscriptionpageheading = await subscriptionpage.subscriptionheading.textContent();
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
  70  |     expect(validationmessage).toBe("Please fill in this field.");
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
  90  |     await expect(subscriptionpage.editsuccessmessage).toBeVisible();
  91  |     const successmessage = await subscriptionpage.editsuccessmessage.textContent();
  92  |     console.log("Success Message:", successmessage);
  93  | 
  94  | });
  95  | 
> 96  | When('user clicks delete button and validates the subscription delete confirmation message', async ({}) => {
      |                                                                      ^ Error: expect(locator).toBeVisible() failed
  97  |  await subscriptionpage.clickdeleteplanbutton()
  98  | });
  99  | 
  100 | When('user cancel the  delete message subscription plan', async ({}) => {
  101 |     await subscriptionpage.clickcancelbutton()
  102 |  
  103 | });
  104 | 
  105 | When('user clicks on the confirm delete button and validates the subscription deleted confirmation message', async ({}) => {
  106 |   await subscriptionpage.clickdeleteplanbutton()
  107 |   await subscriptionpage.clickdeleteconfirmbutton()
  108 | });
  109 | 
  110 | Then('user validates the subscription deleted with status {string}', async ({}, arg) => {
  111 |  await expect(subscriptionpage.deletesucess).toBeVisible();
  112 |     const successmessage = await subscriptionpage.deletesucess.textContent();
  113 |     console.log("Success Message:", successmessage);
  114 | });
  115 | 
  116 | When('user clicks the Billing & MRR Overview tab', async ({}) => {
  117 |   await subscriptionpage.clickbillingtab()
  118 | });
  119 | 
  120 | Then('user validates the revenue telemetry section', async ({}) => {
  121 |   await expect(subscriptionpage.revenueheading).toBeVisible();
  122 |   const revenueheading = await subscriptionpage.revenueheading.textContent();
  123 |   console.log("Revenue Telemetry Section Heading:", revenueheading);
  124 | });
  125 | 
  126 | Then('user validates the billing card Monthly Recurring Revenue \\(MRR)', async ({}) => {
  127 |   await expect(subscriptionpage.billingcardmrr).toBeVisible();
  128 |   const billingcardmrr = await subscriptionpage.billingcardmrr.textContent();
  129 |   console.log("Billing Card Monthly Recurring Revenue (MRR):", billingcardmrr);
  130 | });
  131 | 
  132 | Then('user validates the billing card Annualized Run-Rate \\(ARR)', async ({}) => {
  133 |   await expect(subscriptionpage.billingcardarr).toBeVisible();
  134 |   const billingcardarr = await subscriptionpage.billingcardarr.textContent();
  135 |   console.log("Billing Card Annualized Run-Rate (ARR):", billingcardarr);
  136 | });
  137 | 
  138 | Then('user validates the billing card Active Paying Organizations', async ({}) => {
  139 |   await expect(subscriptionpage.billingcardactivepayingorgs).toBeVisible();
  140 |   const billingcardactivepayingorgs = await subscriptionpage.billingcardactivepayingorgs.textContent();
  141 |   console.log("Billing Card Active Paying Organizations:", billingcardactivepayingorgs);
  142 | });
  143 | 
  144 | Then('user validates the billing card Payment Success Rate', async ({}) => {
  145 |   await expect(subscriptionpage.billingcardpaymentsuccessrate).toBeVisible();
  146 |   const billingcardpaymentsuccessrate = await subscriptionpage.billingcardpaymentsuccessrate.textContent();
  147 |   console.log("Billing Card Payment Success Rate:", billingcardpaymentsuccessrate);
  148 | });
  149 | 
  150 | Then('user validates the billing card Total Lifetime Revenue', async ({}) => {
  151 |   await expect(subscriptionpage.billingcardtotallifetimerevenue).toBeVisible();
  152 |   const billingcardtotallifetimerevenue = await subscriptionpage.billingcardtotallifetimerevenue.textContent();
  153 |   console.log("Billing Card Total Lifetime Revenue:", billingcardtotallifetimerevenue);
  154 | });
  155 | 
  156 | Then('user validates the billing card Total Transactions', async ({}) => {
  157 |   await expect(subscriptionpage.billingcardtotaltransactions).toBeVisible();
  158 |   const billingcardtotaltransactions = await subscriptionpage.billingcardtotaltransactions.textContent();
  159 |   console.log("Billing Card Total Transactions:", billingcardtotaltransactions);
  160 | });
  161 | 
  162 | Then('user validates the billing card Refunded Transactions', async ({}) => {
  163 |   await expect(subscriptionpage.billingcardrefundedtransactions).toBeVisible();
  164 |   const billingcardrefundedtransactions = await subscriptionpage.billingcardrefundedtransactions.textContent();
  165 |   console.log("Billing Card Refunded Transactions:", billingcardrefundedtransactions);
  166 | });
  167 | 
  168 | Then('user validates ARR is {int} times MRR', async ({}, arg) => {
  169 |  await expect(subscriptionpage.billingcardarr).toBeVisible();
  170 |   const billingcardarr = await subscriptionpage.billingcardarr.textContent();
  171 |   const billingcardmrr = await subscriptionpage.billingcardmrr.textContent();
  172 |   const arrValue = parseFloat(billingcardarr.replace(/[^0-9.-]+/g, ""));
  173 |   const mrrValue = parseFloat(billingcardmrr.replace(/[^0-9.-]+/g, ""));
  174 |   console.log("ARR Value:", arrValue);
  175 |   console.log("MRR Value:", mrrValue);
  176 |   expect(arrValue).toBeCloseTo(mrrValue * 12, 2);
  177 | });
  178 | 
  179 | Then('user validates the payment success rate is between {int} and {int}', async ({}, arg, arg1) => {
  180 |   await expect(subscriptionpage.billingcardpaymentsuccessrate).toBeVisible();
  181 |   const billingcardpaymentsuccessrate = await subscriptionpage.billingcardpaymentsuccessrate.textContent();
  182 |   const paymentSuccessRateValue = parseFloat(billingcardpaymentsuccessrate.replace(/[^0-9.-]+/g, ""));
  183 |   console.log("Payment Success Rate Value:", paymentSuccessRateValue);
  184 |   expect(paymentSuccessRateValue).toBeGreaterThanOrEqual(arg);
  185 |   expect(paymentSuccessRateValue).toBeLessThanOrEqual(arg1);
  186 | });
  187 | 
  188 | When('user clicks the Transactions & Invoices tab', async ({}) => {
  189 |   await subscriptionpage.clicktransactionstab();
  190 | });
  191 | 
  192 | Then('user validates the transaction history section', async ({}) => {
  193 |  await expect(subscriptionpage.transactionheading).toBeVisible();
  194 |   const transactionheading = await subscriptionpage.transactionheading.textContent();
  195 |   console.log("Transaction History Section Heading:", transactionheading);
  196 | });
```