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
              - generic [ref=e129]: ENTERPRISE
              - generic [ref=e130]:
                - button "Edit Plan" [ref=e131]
                - button "Delete Plan" [ref=e134]
            - heading "Enterprise Tier" [level=3] [ref=e138]
            - paragraph [ref=e139]: Uncapped enterprise edition with ATS Recruitment, Grievances, Exits, API & SSO
            - generic [ref=e140]:
              - generic [ref=e141]: $299.00
              - generic [ref=e142]: / USD month
            - generic [ref=e143]:
              - generic [ref=e144]: Features & Limits
              - generic [ref=e145]:
                - generic [ref=e146]: EMPLOYEE MANAGEMENT
                - generic [ref=e150]: "1"
              - generic [ref=e151]:
                - generic [ref=e152]: DEPARTMENT MANAGEMENT
                - generic [ref=e156]: "1"
              - generic [ref=e157]:
                - generic [ref=e158]: ATTENDANCE TRACKING
                - generic [ref=e162]: "1"
              - generic [ref=e163]:
                - generic [ref=e164]: TIMESHEET MANAGEMENT
                - generic [ref=e168]: "1"
              - generic [ref=e169]:
                - generic [ref=e170]: SHIFT MANAGEMENT
                - generic [ref=e174]: "1"
              - generic [ref=e175]:
                - generic [ref=e176]: LEAVE MANAGEMENT
                - generic [ref=e180]: "1"
              - generic [ref=e181]: + 17 additional features
          - generic [ref=e182]:
            - generic [ref=e183]: Version 1
            - generic [ref=e184]: Active
        - generic [ref=e186]:
          - generic [ref=e187]:
            - heading "Create Subscription Plan" [level=3] [ref=e188]
            - button [ref=e189]
          - generic [ref=e193]:
            - generic [ref=e194]:
              - generic [ref=e195]: Plan Code
              - textbox "e.g. ENTERPRISE_PLUS" [active] [ref=e196]
            - generic [ref=e197]:
              - generic [ref=e198]: Display Name
              - textbox "e.g. Enterprise Plus Tier" [ref=e199]
            - generic [ref=e200]:
              - generic [ref=e201]:
                - generic [ref=e202]: Monthly Price
                - spinbutton [ref=e203]: "0"
              - generic [ref=e204]:
                - generic [ref=e205]: Currency
                - textbox [ref=e206]
            - generic [ref=e207]:
              - generic [ref=e208]: Description
              - textbox "Summary of modules and capabilities provided" [ref=e209]
            - generic [ref=e210]:
              - button "Cancel" [ref=e211]
              - button "Create Plan" [ref=e212] [cursor=pointer]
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
> 70  |     expect(validationmessage).toBe("Please fill out this field.");
      |                               ^ Error: expect(received).toBe(expected) // Object.is equality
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
  96  | When('user clicks delete button and validates the subscription delete confirmation message', async ({}) => {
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
  126 | 
  127 | 
  128 | When('user clicks the Transactions & Invoices tab', async ({}) => {
  129 |   await subscriptionpage.clicktransactionstab();
  130 | });
  131 | 
  132 | Then('user validates the transaction history section', async ({}) => {
  133 |  await expect(subscriptionpage.transactionheading).toBeVisible();
  134 |   const transactionheading = await subscriptionpage.transactionheading.textContent();
  135 |   console.log("Transaction History Section Heading:", transactionheading);
  136 | });
  137 | 
  138 | Then('user validates the empty transaction message', async ({}) => {
  139 |   await expect(subscriptionpage.notransactions).toBeVisible();
  140 |   const notransactionsmessage = await subscriptionpage.notransactions.textContent();
  141 |   console.log("Empty Transaction Message:", notransactionsmessage);
  142 | });
  143 | 
  144 | When('user searches the transaction INV-{int}  {string}', async ({}, searchinvoice, arg1) => {
  145 |   await subscriptionpage.entersearchinvoice(searchinvoice);
  146 |   await expect(subscriptionpage.searchinvoice).toHaveValue(searchinvoice);
  147 |  const searchinvoicevalue = await subscriptionpage.searchinvoice.inputValue();
  148 |   console.log("Searched Invoice Value:", searchinvoicevalue);
  149 | });
  150 | 
  151 | When('user searches the transaction  {string}', async ({}, statusfilter) => {
  152 |  await subscriptionpage.selectstatusfilter(statusfilter);
  153 |   const expectedstatusfilter = await subscriptionpage.statusfilterdropdown.textContent();
  154 |   const actualstatusfilter = await subscriptionpage.pagecontent.textContent();
  155 | });
  156 | 
  157 | 
  158 | When('user selects every status filter option {string}', async ({}, statusfilter) => {
  159 |   await subscriptionpage.selectstatusfilter(statusfilter);
  160 |   const actualstatusfilter = await subscriptionpage.pagecontent.textContent();
  161 |   console.log("Selected Status Filter Option:", statusfilter);
  162 |   console.log("Actual Page Content:", actualstatusfilter);
  163 |   if (actualstatusfilter?.includes("No transactions")) {
  164 |     console.log("No transactions available for this status filter.");
  165 |   }   
  166 |   else {
  167 |     console.log("Status filter content displayed successfully.");
  168 |   } 
  169 |  
  170 | });
```