# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Subscription.feature.spec.js >> HRMS super Admin panel subscription management >> verify subscription page content >> Example #1
- Location: .features-gen\features\Subscription.feature.spec.js:13:9

# Error details

```
TypeError: Cannot read properties of undefined (reading 'evaluate')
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
                - generic [ref=e139]: SADA
                - generic [ref=e140]:
                  - button "Edit Plan" [ref=e141]
                  - button "Delete Plan" [ref=e144]
              - heading "SADA" [level=3] [ref=e148]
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
                - generic [ref=e161]: ASCSACASC
                - generic [ref=e162]:
                  - button "Edit Plan" [ref=e163]
                  - button "Delete Plan" [ref=e166]
              - heading "ASCSACASC" [level=3] [ref=e170]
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
                - generic [ref=e183]: CXCDDCV
                - generic [ref=e184]:
                  - button "Edit Plan" [ref=e185]
                  - button "Delete Plan" [ref=e188]
              - heading "CXCDDCV" [level=3] [ref=e192]
              - paragraph [ref=e193]: Core HR plan
              - generic [ref=e194]:
                - generic [ref=e195]: $0.00
                - generic [ref=e196]: / USD month
              - generic [ref=e197]:
                - generic [ref=e198]: Features & Limits
                - text: Default standard access
            - generic [ref=e199]:
              - generic [ref=e200]: Version 1
              - generic [ref=e201]: Active
          - generic [ref=e202]:
            - generic [ref=e203]:
              - generic [ref=e204]:
                - generic [ref=e205]: VHMBH
                - generic [ref=e206]:
                  - button "Edit Plan" [ref=e207]
                  - button "Delete Plan" [ref=e210]
              - heading "VHMBH" [level=3] [ref=e214]
              - paragraph [ref=e215]: Core HR plan
              - generic [ref=e216]:
                - generic [ref=e217]: $0.00
                - generic [ref=e218]: / USD month
              - generic [ref=e219]:
                - generic [ref=e220]: Features & Limits
                - text: Default standard access
            - generic [ref=e221]:
              - generic [ref=e222]: Version 1
              - generic [ref=e223]: Active
          - generic [ref=e224]:
            - generic [ref=e225]:
              - generic [ref=e226]:
                - generic [ref=e227]: STARTER
                - generic [ref=e228]:
                  - button "Edit Plan" [ref=e229]
                  - button "Delete Plan" [ref=e232]
              - heading "Starter Tier" [level=3] [ref=e236]
              - paragraph [ref=e237]: Essential HR, time, attendance, shifts, and asset tracking for growing teams
              - generic [ref=e238]:
                - generic [ref=e239]: $29.00
                - generic [ref=e240]: / USD month
              - generic [ref=e241]:
                - generic [ref=e242]: Features & Limits
                - generic [ref=e243]:
                  - generic [ref=e244]: ATTENDANCE TRACKING
                  - generic [ref=e248]: "1"
                - generic [ref=e249]:
                  - generic [ref=e250]: TIMESHEET MANAGEMENT
                  - generic [ref=e254]: "1"
                - generic [ref=e255]:
                  - generic [ref=e256]: SHIFT MANAGEMENT
                  - generic [ref=e260]: "1"
                - generic [ref=e261]:
                  - generic [ref=e262]: LEAVE MANAGEMENT
                  - generic [ref=e266]: "1"
                - generic [ref=e267]:
                  - generic [ref=e268]: TICKET HELPDESK
                  - generic [ref=e272]: "1"
                - generic [ref=e273]:
                  - generic [ref=e274]: ASSET MANAGEMENT
                  - generic [ref=e278]: "1"
                - generic [ref=e279]: + 7 additional features
            - generic [ref=e280]:
              - generic [ref=e281]: Version 1
              - generic [ref=e282]: Active
          - generic [ref=e283]:
            - generic [ref=e284]:
              - generic [ref=e285]:
                - generic [ref=e286]: PROFESSIONAL
                - generic [ref=e287]:
                  - button "Edit Plan" [ref=e288]
                  - button "Delete Plan" [ref=e291]
              - heading "Professional Tier" [level=3] [ref=e295]
              - paragraph [ref=e296]: Complete HRMS suite with Payroll, Performance Appraisals, Training, and Analytics
              - generic [ref=e297]:
                - generic [ref=e298]: $99.00
                - generic [ref=e299]: / USD month
              - generic [ref=e300]:
                - generic [ref=e301]: Features & Limits
                - generic [ref=e302]:
                  - generic [ref=e303]: AUDIT LOGS
                  - generic [ref=e307]: "1"
                - generic [ref=e308]:
                  - generic [ref=e309]: CUSTOM ROLES
                  - generic [ref=e313]: "1"
                - generic [ref=e314]:
                  - generic [ref=e315]: MAX EMPLOYEES
                  - generic [ref=e319]: "100"
                - generic [ref=e320]:
                  - generic [ref=e321]: STORAGE LIMIT GB
                  - generic [ref=e325]: "50"
                - generic [ref=e326]:
                  - generic [ref=e327]: MAX DEPARTMENTS
                  - generic [ref=e331]: "25"
                - generic [ref=e332]:
                  - generic [ref=e333]: MAX CUSTOM ROLES
                  - generic [ref=e337]: "10"
                - generic [ref=e338]: + 12 additional features
            - generic [ref=e339]:
              - generic [ref=e340]: Version 1
              - generic [ref=e341]: Active
          - generic [ref=e342]:
            - generic [ref=e343]:
              - generic [ref=e344]:
                - generic [ref=e345]: PLAN001
                - generic [ref=e346]:
                  - button "Edit Plan" [ref=e347]
                  - button "Delete Plan" [ref=e350]
              - heading "PLAN001" [level=3] [ref=e354]
              - paragraph [ref=e355]: Core HR plan
              - generic [ref=e356]:
                - generic [ref=e357]: $100.00
                - generic [ref=e358]: / USD month
              - generic [ref=e359]:
                - generic [ref=e360]: Features & Limits
                - text: Default standard access
            - generic [ref=e361]:
              - generic [ref=e362]: Version 1
              - generic [ref=e363]: Active
          - generic [ref=e364]:
            - generic [ref=e365]:
              - generic [ref=e366]:
                - generic [ref=e367]: ENTERPRISE
                - generic [ref=e368]:
                  - button "Edit Plan" [ref=e369]
                  - button "Delete Plan" [ref=e372]
              - heading "Enterprise Tier" [level=3] [ref=e376]
              - paragraph [ref=e377]: Uncapped enterprise edition with ATS Recruitment, Grievances, Exits, API & SSO
              - generic [ref=e378]:
                - generic [ref=e379]: $299.00
                - generic [ref=e380]: / USD month
              - generic [ref=e381]:
                - generic [ref=e382]: Features & Limits
                - generic [ref=e383]:
                  - generic [ref=e384]: LEAVE MANAGEMENT
                  - generic [ref=e388]: "1"
                - generic [ref=e389]:
                  - generic [ref=e390]: PAYROLL MANAGEMENT
                  - generic [ref=e394]: "1"
                - generic [ref=e395]:
                  - generic [ref=e396]: RECRUITMENT MANAGEMENT
                  - generic [ref=e400]: "1"
                - generic [ref=e401]:
                  - generic [ref=e402]: PERFORMANCE MANAGEMENT
                  - generic [ref=e406]: "1"
                - generic [ref=e407]:
                  - generic [ref=e408]: TRAINING MANAGEMENT
                  - generic [ref=e412]: "1"
                - generic [ref=e413]:
                  - generic [ref=e414]: GRIEVANCE MANAGEMENT
                  - generic [ref=e418]: "1"
                - generic [ref=e419]: + 17 additional features
            - generic [ref=e420]:
              - generic [ref=e421]: Version 1
              - generic [ref=e422]: Active
        - generic [ref=e424]:
          - generic [ref=e425]:
            - heading "Create Subscription Plan" [level=3] [ref=e426]
            - button [ref=e427]
          - generic [ref=e431]:
            - generic [ref=e432]:
              - generic [ref=e433]: Plan Code
              - textbox "e.g. ENTERPRISE_PLUS" [active] [ref=e434]
            - generic [ref=e435]:
              - generic [ref=e436]: Display Name
              - textbox "e.g. Enterprise Plus Tier" [ref=e437]
            - generic [ref=e438]:
              - generic [ref=e439]:
                - generic [ref=e440]: Monthly Price
                - spinbutton [ref=e441]: "0"
              - generic [ref=e442]:
                - generic [ref=e443]: Currency
                - textbox [ref=e444]
            - generic [ref=e445]:
              - generic [ref=e446]: Description
              - textbox "Summary of modules and capabilities provided" [ref=e447]
            - generic [ref=e448]:
              - button "Cancel" [ref=e449]
              - button "Create Plan" [ref=e450] [cursor=pointer]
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
> 68  |     const validationmessage = await subscriptionpage.plancodefield.evaluate((el) => el.validationMessage);
      |                                                                    ^ TypeError: Cannot read properties of undefined (reading 'evaluate')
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
  118 |  await expect(subscriptionpage.deletesucess).toBeVisible();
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
```