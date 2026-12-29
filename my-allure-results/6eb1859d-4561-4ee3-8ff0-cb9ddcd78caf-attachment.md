# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Subscription.feature.spec.js >> HRMS super Admin panel userandroles management >> verify subscription page content >> Example #1
- Location: .features-gen\features\Subscription.feature.spec.js:12:9

# Error details

```
TypeError: Cannot read properties of undefined (reading 'textContent')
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
          - generic [ref=e29]: Cluster Operational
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
          - link "Subscription & Billing" [active] [ref=e87] [cursor=pointer]:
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
          - generic [ref=e123]:
            - button "Refresh" [disabled] [ref=e124] [cursor=pointer]
            - button "New Subscription Plan" [ref=e130] [cursor=pointer]
        - generic [ref=e132]:
          - button "Subscription Tiers & Features" [ref=e133] [cursor=pointer]
          - button "Billing & MRR Overview" [ref=e134] [cursor=pointer]
          - button "Transactions & Invoices" [ref=e135] [cursor=pointer]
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
  17  |   const subscriptionpageheading = await subscriptionpage.subscriptionpagecontent.textContent();
  18  |   console.log("Subscription Page Content:", subscriptionpageheading);
  19  | });
  20  | 
  21  | Then('user validates the subscription page content', async ({}) => {
  22  |   await expect(subscriptionpage.subscriptionpagedetails).toBeVisible();
> 23  |   const subscriptionpagecontent = await subscriptionpage.subscriptionpagedetails.textContent();
      |                                                                                  ^ TypeError: Cannot read properties of undefined (reading 'textContent')
  24  |   console.log("Subscription Page Content:", subscriptionpagecontent);
  25  | });
  26  | 
  27  | When('user clicks the refresh button and validates the subscription page content', async ({}) => {
  28  |   await subscriptionpage.clickrefreshbutton();
  29  |   await expect(subscriptionpage.subscriptionpagedetails).toBeVisible();
  30  |   const subscriptionpagedetails = await subscriptionpage.subscriptionpagecontent.textContent();
  31  |   console.log("Subscription Page Content:", subscriptionpagedetails);
  32  | });
  33  | 
  34  | When('use clicks New subscription button and validates the subscription creation page content', async ({}) => {
  35  |   await subscriptionpage.clicknewsubscriptionbutton();
  36  |   await expect(subscriptionpage.newsubsciptionpageheader).toBeVisible();
  37  |   const subscriptioncreationpageheader = await subscriptionpage.newsubsciptionpageheader.textContent();
  38  |   console.log("Subscription Creation Page Content:", subscriptioncreationpageheader);
  39  | });
  40  | 
  41  | When('user enters the subscription plancode {string}', async ({}, plancode) => {
  42  |   await subscriptionpage.entersubscriptionplancode(plancode);
  43  | });
  44  | 
  45  | When('user enters the Displayname {string}', async ({}, Displayname) => {
  46  |   await subscriptionpage.entersubscriptiondisplayname(Displayname);
  47  | });
  48  | 
  49  | When('user enters the monthly price {string}', async ({}, monthlyprice) => {
  50  |   await subscriptionpage.entersubscriptionmonthlyprice(monthlyprice);
  51  | });
  52  | 
  53  | When('user enters the currency {string}', async ({}, currency) => {
  54  |   await subscriptionpage.entersubscriptioncurrency(currency);
  55  | });
  56  | 
  57  | When('user enters the Descriptionname {string}', async ({}, Descriptionname) => {
  58  |   await subscriptionpage.entersubscriptiondescription(Descriptionname);
  59  | });
  60  | 
  61  | When('user enters the subscription status {string}', async ({}, subscriptionstatus) => {
  62  |   await subscriptionpage.entersubscriptionstatus(subscriptionstatus);  
  63  | });
  64  | 
  65  | Then('user validates the subscription created with status {string}', async ({}, status) => {
  66  |   await subscriptionpage.clickcreateplanbutton();
  67  |   if(status=="failure"){
  68  |     const validationmessage = await subscriptionpage.plancodefield.evaluate((el) => el.validationMessage);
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
  91  |     const validationmessage = await subscriptionpage.plancodefield.evaluate((el) => el.validationMessage);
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
  118 |  await expect(subscriptionpage.deletesucess).toBeVisible();
  119 |     const successmessage = await subscriptionpage.deletesucess.textContent();
  120 |     console.log("Success Message:", successmessage);
  121 | });
  122 | 
  123 | When('user clicks the Billing & MRR Overview tab', async ({}) => {
```