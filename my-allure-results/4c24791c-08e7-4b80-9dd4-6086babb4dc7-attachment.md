# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Subscription.feature.spec.js >> HRMS super Admin panel subscription management >> verify subscription page content >> Example #2
- Location: .features-gen\features\Subscription.feature.spec.js:25:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('alert').filter({ hasText: /Subscription plan created successfully/ }).first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('alert').filter({ hasText: /Subscription plan created successfully/ }).first() with timeout 5000ms
  - waiting for getByRole('alert').filter({ hasText: /Subscription plan created successfully/ }).first()

```

```yaml
- region "Notifications Alt+T":
  - img
  - text: Already exists in this plan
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
- heading "No Subscription Plans Configured" [level=3]
- paragraph: Create subscription tiers to enable tenant onboarding with feature gating.
- button "Create First Plan"
- heading "Create Subscription Plan" [level=3]
- button
- text: Plan Code
- textbox "e.g. ENTERPRISE_PLUS": Plan008
- text: Display Name
- textbox "e.g. Enterprise Plus Tier": Test Plan
- text: Monthly Price
- spinbutton: "100"
- text: Currency
- textbox: USD
- text: Description
- textbox "Summary of modules and capabilities provided": This is a test plan description
- button "Cancel"
- button "Create Plan"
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
  16  |    await expect(subscriptionpage.page).toHaveURL(/subscription_billing/)
  17  |   await expect(subscriptionpage.subscriptionheading).toBeVisible();
  18  |   const subscriptionpageheading = await subscriptionpage.subscriptionheading.textContent();
  19  |   console.log("Subscription Page Content:", subscriptionpageheading);
  20  | });
  21  | 
  22  | Then('user validates the subscription page content', async ({}) => {
  23  |   await expect(subscriptionpage.subscriptionpagedetails).toBeVisible();
  24  |   const subscriptionpagecontent = await subscriptionpage.subscriptionpagedetails.allTextContents();
  25  |    console.log(subscriptionpagecontent.join('\n'));
  26  |  
  27  | });
  28  | 
  29  | When('user clicks the refresh button and validates the subscription page content', async ({}) => {
  30  |   await subscriptionpage.refreshsubscriptionpage();
  31  |   await expect(subscriptionpage.subscriptionpagedetails).toBeVisible();
  32  |   const subscriptionpagedetails = await subscriptionpage.subscriptionpagedetails.allTextContents();
  33  |   console.log(subscriptionpagedetails.join('\n'));
  34  |   
  35  | });
  36  | 
  37  | When('use clicks New subscription button and validates the subscription creation page content', async ({}) => {
  38  |   await subscriptionpage.clicknewsubscriptionplan();
  39  |   await expect(subscriptionpage.newsubscriptionpageheader).toBeVisible();
  40  |   const subscriptioncreationpageheader = await subscriptionpage.newsubscriptionpageheader.textContent();
  41  |   console.log("Subscription Creation Page Content:", subscriptioncreationpageheader);
  42  | });
  43  | 
  44  | 
  45  | When('user enters the subscription plancode {string}', async ({}, plancode) => {
  46  |   await subscriptionpage.entersubscriptionplancode(plancode);
  47  | });
  48  | 
  49  | When('user enters the Displayname {string}', async ({}, Displayname) => {
  50  |   await subscriptionpage.entersubscriptiondisplayname(Displayname);
  51  | });
  52  | 
  53  | When('user enters the monthly price {string}', async ({}, monthlyprice) => {
  54  |   await subscriptionpage.entersubscriptionmonthlyprice(monthlyprice);
  55  | });
  56  | 
  57  | When('user enters the currency {string}', async ({}, currency) => {
  58  |   await subscriptionpage.entersubscriptioncurrency(currency);
  59  | });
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
> 74  |     await expect(subscriptionpage.successmessage).toBeVisible();
      |                                                   ^ Error: expect(locator).toBeVisible() failed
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
  160 |   await subscriptionpage.selectstatusfilter(statusfilter);
  161 |   const actualstatusfilter = await subscriptionpage.pagecontent.textContent();
  162 |   console.log("Selected Status Filter Option:", statusfilter);
  163 |   console.log("Actual Page Content:", actualstatusfilter);
  164 |   if (actualstatusfilter?.includes("No transactions")) {
  165 |     console.log("No transactions available for this status filter.");
  166 |   }   
  167 |   else {
  168 |     console.log("Status filter content displayed successfully.");
  169 |   } 
  170 |  
  171 | });
  172 | 
  173 | 
  174 | When('user selects every gateway filter option {string}', async ({}, gatewayfilter) => {
```