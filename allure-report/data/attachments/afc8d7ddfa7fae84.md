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
Received: "Please fill in this field."
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - region "Notifications Alt+T":
    - generic [ref=e4]:
      - text: Welcome back, Super Admin!
      - button "close" [ref=e8] [cursor=pointer]
      - generic [ref=e11]:
        - progressbar "notification timer"
  - generic [ref=e13]:
    - navigation [ref=e14]:
      - generic [ref=e15]:
        - generic [ref=e16]:
          - button "Toggle Sidebar" [ref=e17] [cursor=pointer]
          - generic [ref=e19]:
            - generic [ref=e20]: HRMS
            - generic [ref=e21]: Platform Super Admin
        - textbox "Search tenants, subscriptions, modules..." [ref=e26]
        - generic [ref=e27]:
          - generic [ref=e28]: Cluster Healthy
          - button "Notifications" [ref=e31] [cursor=pointer]
          - button "S superadmin@hrms.com Root Administrator" [ref=e36] [cursor=pointer]:
            - generic [ref=e37]: S
            - generic [ref=e38]:
              - generic [ref=e39]: superadmin@hrms.com
              - generic [ref=e40]: Root Administrator
    - generic [ref=e43]:
      - complementary [ref=e45]:
        - generic [ref=e46]:
          - generic [ref=e52]:
            - generic [ref=e53]: Super Admin
            - generic [ref=e54]: Platform Console
          - textbox "Search navigation..." [ref=e60]
        - generic [ref=e61]:
          - link "Global Dashboard" [ref=e62] [cursor=pointer]:
            - /url: /dashboard
          - link "Tenant Management" [ref=e69] [cursor=pointer]:
            - /url: /tenant
          - button "Users & Roles" [ref=e76] [cursor=pointer]
          - link "Subscription & Billing" [ref=e86] [cursor=pointer]:
            - /url: /subscription_billing
          - link "Notification Templates" [ref=e92] [cursor=pointer]:
            - /url: /notification_templates
          - link "Analytics & Reports" [ref=e97] [cursor=pointer]:
            - /url: /analytics_reports
          - link "Support & Feedback" [ref=e101] [cursor=pointer]:
            - /url: /support_feedback
        - generic [ref=e107]:
          - generic [ref=e108]: Services Online
          - generic [ref=e111]: 13/13
      - generic [ref=e113]:
        - generic [ref=e114]:
          - generic [ref=e115]:
            - heading "Subscription & Plan Management" [level=1] [ref=e116]
            - paragraph [ref=e121]: Configure subscription tiers, manage real-time billing transactions, and inspect platform telemetry
          - generic [ref=e122]:
            - button "Refresh" [ref=e123] [cursor=pointer]
            - button "New Subscription Plan" [ref=e129] [cursor=pointer]
        - generic [ref=e131]:
          - button "Subscription Tiers & Features" [ref=e132] [cursor=pointer]
          - button "Billing & MRR Overview" [ref=e133] [cursor=pointer]
          - button "Transactions & Invoices" [ref=e134] [cursor=pointer]
        - generic [ref=e135]:
          - generic [ref=e136]:
            - generic [ref=e137]:
              - generic [ref=e138]:
                - generic [ref=e139]: CXCDDCV
                - generic [ref=e140]:
                  - button "Edit Plan" [ref=e141]
                  - button "Delete Plan" [ref=e144]
              - heading "CXCDDCV" [level=3] [ref=e148]
              - paragraph [ref=e149]: Core HR plan
              - generic [ref=e150]:
                - generic [ref=e151]: $0.00
                - generic [ref=e152]: / USD month
              - generic [ref=e153]:
                - generic [ref=e154]: Features & Limits
                - text: Default standard access
            - generic [ref=e155]:
              - generic [ref=e156]: Version 1
              - generic [ref=e157]: Active
          - generic [ref=e158]:
            - generic [ref=e159]:
              - generic [ref=e160]:
                - generic [ref=e161]: VHMBH
                - generic [ref=e162]:
                  - button "Edit Plan" [ref=e163]
                  - button "Delete Plan" [ref=e166]
              - heading "VHMBH" [level=3] [ref=e170]
              - paragraph [ref=e171]: Core HR plan
              - generic [ref=e172]:
                - generic [ref=e173]: $0.00
                - generic [ref=e174]: / USD month
              - generic [ref=e175]:
                - generic [ref=e176]: Features & Limits
                - text: Default standard access
            - generic [ref=e177]:
              - generic [ref=e178]: Version 1
              - generic [ref=e179]: Active
          - generic [ref=e180]:
            - generic [ref=e181]:
              - generic [ref=e182]:
                - generic [ref=e183]: STARTER
                - generic [ref=e184]:
                  - button "Edit Plan" [ref=e185]
                  - button "Delete Plan" [ref=e188]
              - heading "Starter Tier" [level=3] [ref=e192]
              - paragraph [ref=e193]: Essential HR, time, attendance, shifts, and asset tracking for growing teams
              - generic [ref=e194]:
                - generic [ref=e195]: $29.00
                - generic [ref=e196]: / USD month
              - generic [ref=e197]:
                - generic [ref=e198]: Features & Limits
                - generic [ref=e199]:
                  - generic [ref=e200]: EMPLOYEE MANAGEMENT
                  - generic [ref=e204]: "1"
                - generic [ref=e205]:
                  - generic [ref=e206]: DEPARTMENT MANAGEMENT
                  - generic [ref=e210]: "1"
                - generic [ref=e211]:
                  - generic [ref=e212]: ATTENDANCE TRACKING
                  - generic [ref=e216]: "1"
                - generic [ref=e217]:
                  - generic [ref=e218]: TIMESHEET MANAGEMENT
                  - generic [ref=e222]: "1"
                - generic [ref=e223]:
                  - generic [ref=e224]: SHIFT MANAGEMENT
                  - generic [ref=e228]: "1"
                - generic [ref=e229]:
                  - generic [ref=e230]: LEAVE MANAGEMENT
                  - generic [ref=e234]: "1"
                - generic [ref=e235]: + 7 additional features
            - generic [ref=e236]:
              - generic [ref=e237]: Version 1
              - generic [ref=e238]: Active
          - generic [ref=e239]:
            - generic [ref=e240]:
              - generic [ref=e241]:
                - generic [ref=e242]: PROFESSIONAL
                - generic [ref=e243]:
                  - button "Edit Plan" [ref=e244]
                  - button "Delete Plan" [ref=e247]
              - heading "Professional Tier" [level=3] [ref=e251]
              - paragraph [ref=e252]: Complete HRMS suite with Payroll, Performance Appraisals, Training, and Analytics
              - generic [ref=e253]:
                - generic [ref=e254]: $99.00
                - generic [ref=e255]: / USD month
              - generic [ref=e256]:
                - generic [ref=e257]: Features & Limits
                - generic [ref=e258]:
                  - generic [ref=e259]: ASSET MANAGEMENT
                  - generic [ref=e263]: "1"
                - generic [ref=e264]:
                  - generic [ref=e265]: ANALYTICS REPORTS
                  - generic [ref=e269]: "1"
                - generic [ref=e270]:
                  - generic [ref=e271]: AUDIT LOGS
                  - generic [ref=e275]: "1"
                - generic [ref=e276]:
                  - generic [ref=e277]: CUSTOM ROLES
                  - generic [ref=e281]: "1"
                - generic [ref=e282]:
                  - generic [ref=e283]: MAX EMPLOYEES
                  - generic [ref=e287]: "100"
                - generic [ref=e288]:
                  - generic [ref=e289]: STORAGE LIMIT GB
                  - generic [ref=e293]: "50"
                - generic [ref=e294]: + 12 additional features
            - generic [ref=e295]:
              - generic [ref=e296]: Version 1
              - generic [ref=e297]: Active
          - generic [ref=e298]:
            - generic [ref=e299]:
              - generic [ref=e300]:
                - generic [ref=e301]: PLAN001
                - generic [ref=e302]:
                  - button "Edit Plan" [ref=e303]
                  - button "Delete Plan" [ref=e306]
              - heading "PLAN001" [level=3] [ref=e310]
              - paragraph [ref=e311]: Core HR plan
              - generic [ref=e312]:
                - generic [ref=e313]: $100.00
                - generic [ref=e314]: / USD month
              - generic [ref=e315]:
                - generic [ref=e316]: Features & Limits
                - text: Default standard access
            - generic [ref=e317]:
              - generic [ref=e318]: Version 1
              - generic [ref=e319]: Active
          - generic [ref=e320]:
            - generic [ref=e321]:
              - generic [ref=e322]:
                - generic [ref=e323]: PLAN002
                - generic [ref=e324]:
                  - button "Edit Plan" [ref=e325]
                  - button "Delete Plan" [ref=e328]
              - heading "PLAN002" [level=3] [ref=e332]
              - paragraph [ref=e333]: Core HR plan
              - generic [ref=e334]:
                - generic [ref=e335]: $100.00
                - generic [ref=e336]: / USD month
              - generic [ref=e337]:
                - generic [ref=e338]: Features & Limits
                - text: Default standard access
            - generic [ref=e339]:
              - generic [ref=e340]: Version 1
              - generic [ref=e341]: Active
          - generic [ref=e342]:
            - generic [ref=e343]:
              - generic [ref=e344]:
                - generic [ref=e345]: ENTERPRISE
                - generic [ref=e346]:
                  - button "Edit Plan" [ref=e347]
                  - button "Delete Plan" [ref=e350]
              - heading "Enterprise Tier" [level=3] [ref=e354]
              - paragraph [ref=e355]: Uncapped enterprise edition with ATS Recruitment, Grievances, Exits, API & SSO
              - generic [ref=e356]:
                - generic [ref=e357]: $299.00
                - generic [ref=e358]: / USD month
              - generic [ref=e359]:
                - generic [ref=e360]: Features & Limits
                - generic [ref=e361]:
                  - generic [ref=e362]: SHIFT MANAGEMENT
                  - generic [ref=e366]: "1"
                - generic [ref=e367]:
                  - generic [ref=e368]: LEAVE MANAGEMENT
                  - generic [ref=e372]: "1"
                - generic [ref=e373]:
                  - generic [ref=e374]: PAYROLL MANAGEMENT
                  - generic [ref=e378]: "1"
                - generic [ref=e379]:
                  - generic [ref=e380]: RECRUITMENT MANAGEMENT
                  - generic [ref=e384]: "1"
                - generic [ref=e385]:
                  - generic [ref=e386]: PERFORMANCE MANAGEMENT
                  - generic [ref=e390]: "1"
                - generic [ref=e391]:
                  - generic [ref=e392]: TRAINING MANAGEMENT
                  - generic [ref=e396]: "1"
                - generic [ref=e397]: + 17 additional features
            - generic [ref=e398]:
              - generic [ref=e399]: Version 1
              - generic [ref=e400]: Active
        - generic [ref=e402]:
          - generic [ref=e403]:
            - heading "Create Subscription Plan" [level=3] [ref=e404]
            - button [ref=e405]
          - generic [ref=e409]:
            - generic [ref=e410]:
              - generic [ref=e411]: Plan Code
              - textbox "e.g. ENTERPRISE_PLUS" [active] [ref=e412]
            - generic [ref=e413]:
              - generic [ref=e414]: Display Name
              - textbox "e.g. Enterprise Plus Tier" [ref=e415]
            - generic [ref=e416]:
              - generic [ref=e417]:
                - generic [ref=e418]: Monthly Price
                - spinbutton [ref=e419]: "0"
              - generic [ref=e420]:
                - generic [ref=e421]: Currency
                - textbox [ref=e422]
            - generic [ref=e423]:
              - generic [ref=e424]: Description
              - textbox "Summary of modules and capabilities provided" [ref=e425]
            - generic [ref=e426]:
              - button "Cancel" [ref=e427]
              - button "Create Plan" [ref=e428] [cursor=pointer]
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
```