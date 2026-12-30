# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Subscription.feature.spec.js >> HRMS super Admin panel subscription management >> verify subscription page content >> Example #1
- Location: .features-gen\features\Subscription.feature.spec.js:13:9

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Please fill out this field."
Received: "Fill out this field"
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
          - generic [ref=e112]:
            - button "Refresh" [ref=e113] [cursor=pointer]
            - button "New Subscription Plan" [ref=e119] [cursor=pointer]
        - generic [ref=e121]:
          - button "Subscription Tiers & Features" [ref=e122] [cursor=pointer]
          - button "Billing & MRR Overview" [ref=e123] [cursor=pointer]
          - button "Transactions & Invoices" [ref=e124] [cursor=pointer]
        - generic [ref=e126]:
          - generic [ref=e127]:
            - generic [ref=e128]:
              - generic [ref=e129]: PLAN012
              - generic [ref=e130]:
                - button "Edit Plan" [ref=e131]
                - button "Delete Plan" [ref=e134]
            - heading "PLAN012" [level=3] [ref=e138]
            - paragraph [ref=e139]: Core HR plan
            - generic [ref=e140]:
              - generic [ref=e141]: $0.00
              - generic [ref=e142]: / USD month
            - generic [ref=e143]:
              - generic [ref=e144]: Features & Limits
              - text: Default standard access
          - generic [ref=e145]:
            - generic [ref=e146]: Version 1
            - generic [ref=e147]: Active
        - generic [ref=e149]:
          - generic [ref=e150]:
            - heading "Create Subscription Plan" [level=3] [ref=e151]
            - button [ref=e152]
          - generic [ref=e156]:
            - generic [ref=e157]:
              - generic [ref=e158]: Plan Code
              - textbox "e.g. ENTERPRISE_PLUS" [active] [ref=e159]
            - generic [ref=e160]:
              - generic [ref=e161]: Display Name
              - textbox "e.g. Enterprise Plus Tier" [ref=e162]
            - generic [ref=e163]:
              - generic [ref=e164]:
                - generic [ref=e165]: Monthly Price
                - spinbutton [ref=e166]: "0"
              - generic [ref=e167]:
                - generic [ref=e168]: Currency
                - textbox [ref=e169]
            - generic [ref=e170]:
              - generic [ref=e171]: Description
              - textbox "Summary of modules and capabilities provided" [ref=e172]
            - generic [ref=e173]:
              - button "Cancel" [ref=e174]
              - button "Create Plan" [ref=e175] [cursor=pointer]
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
> 71  |     expect(validationmessage).toBe("Please fill out this field.");
      |                               ^ Error: expect(received).toBe(expected) // Object.is equality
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
```