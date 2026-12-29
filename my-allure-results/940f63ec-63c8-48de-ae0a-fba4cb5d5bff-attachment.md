# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Subscription.feature.spec.js >> HRMS super Admin panel userandroles management >> verify subscription page content >> Example #1
- Location: .features-gen\features\Subscription.feature.spec.js:12:9

# Error details

```
TypeError: subscriptionpage.clicknewsubscriptionbutton is not a function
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
          - generic [ref=e123]:
            - button "Refresh" [disabled] [ref=e124] [cursor=pointer]
            - button "New Subscription Plan" [ref=e130] [cursor=pointer]
        - generic [ref=e132]:
          - button "Subscription Tiers & Features" [ref=e133] [cursor=pointer]
          - button "Billing & MRR Overview" [ref=e134] [cursor=pointer]
          - button "Transactions & Invoices" [ref=e135] [cursor=pointer]
        - generic [ref=e136]:
          - generic [ref=e137]:
            - generic [ref=e138]:
              - generic [ref=e139]:
                - generic [ref=e140]: SADA
                - generic [ref=e141]:
                  - button "Edit Plan" [ref=e142]
                  - button "Delete Plan" [ref=e145]
              - heading "SADA" [level=3] [ref=e149]
              - paragraph [ref=e150]: Core HR plan
              - generic [ref=e151]:
                - generic [ref=e152]: $0.00
                - generic [ref=e153]: / USD month
              - generic [ref=e154]:
                - generic [ref=e155]: Features & Limits
                - text: Default standard access
            - generic [ref=e156]:
              - generic [ref=e157]: Version 1
              - generic [ref=e158]: Active
          - generic [ref=e159]:
            - generic [ref=e160]:
              - generic [ref=e161]:
                - generic [ref=e162]: ASCSACASC
                - generic [ref=e163]:
                  - button "Edit Plan" [ref=e164]
                  - button "Delete Plan" [ref=e167]
              - heading "ASCSACASC" [level=3] [ref=e171]
              - paragraph [ref=e172]: Core HR plan
              - generic [ref=e173]:
                - generic [ref=e174]: $0.00
                - generic [ref=e175]: / USD month
              - generic [ref=e176]:
                - generic [ref=e177]: Features & Limits
                - text: Default standard access
            - generic [ref=e178]:
              - generic [ref=e179]: Version 1
              - generic [ref=e180]: Active
          - generic [ref=e181]:
            - generic [ref=e182]:
              - generic [ref=e183]:
                - generic [ref=e184]: CXCDDCV
                - generic [ref=e185]:
                  - button "Edit Plan" [ref=e186]
                  - button "Delete Plan" [ref=e189]
              - heading "CXCDDCV" [level=3] [ref=e193]
              - paragraph [ref=e194]: Core HR plan
              - generic [ref=e195]:
                - generic [ref=e196]: $0.00
                - generic [ref=e197]: / USD month
              - generic [ref=e198]:
                - generic [ref=e199]: Features & Limits
                - text: Default standard access
            - generic [ref=e200]:
              - generic [ref=e201]: Version 1
              - generic [ref=e202]: Active
          - generic [ref=e203]:
            - generic [ref=e204]:
              - generic [ref=e205]:
                - generic [ref=e206]: VHMBH
                - generic [ref=e207]:
                  - button "Edit Plan" [ref=e208]
                  - button "Delete Plan" [ref=e211]
              - heading "VHMBH" [level=3] [ref=e215]
              - paragraph [ref=e216]: Core HR plan
              - generic [ref=e217]:
                - generic [ref=e218]: $0.00
                - generic [ref=e219]: / USD month
              - generic [ref=e220]:
                - generic [ref=e221]: Features & Limits
                - text: Default standard access
            - generic [ref=e222]:
              - generic [ref=e223]: Version 1
              - generic [ref=e224]: Active
          - generic [ref=e225]:
            - generic [ref=e226]:
              - generic [ref=e227]:
                - generic [ref=e228]: STARTER
                - generic [ref=e229]:
                  - button "Edit Plan" [ref=e230]
                  - button "Delete Plan" [ref=e233]
              - heading "Starter Tier" [level=3] [ref=e237]
              - paragraph [ref=e238]: Essential HR, time, attendance, shifts, and asset tracking for growing teams
              - generic [ref=e239]:
                - generic [ref=e240]: $29.00
                - generic [ref=e241]: / USD month
              - generic [ref=e242]:
                - generic [ref=e243]: Features & Limits
                - generic [ref=e244]:
                  - generic [ref=e245]: ATTENDANCE TRACKING
                  - generic [ref=e249]: "1"
                - generic [ref=e250]:
                  - generic [ref=e251]: TIMESHEET MANAGEMENT
                  - generic [ref=e255]: "1"
                - generic [ref=e256]:
                  - generic [ref=e257]: SHIFT MANAGEMENT
                  - generic [ref=e261]: "1"
                - generic [ref=e262]:
                  - generic [ref=e263]: LEAVE MANAGEMENT
                  - generic [ref=e267]: "1"
                - generic [ref=e268]:
                  - generic [ref=e269]: TICKET HELPDESK
                  - generic [ref=e273]: "1"
                - generic [ref=e274]:
                  - generic [ref=e275]: ASSET MANAGEMENT
                  - generic [ref=e279]: "1"
                - generic [ref=e280]: + 7 additional features
            - generic [ref=e281]:
              - generic [ref=e282]: Version 1
              - generic [ref=e283]: Active
          - generic [ref=e284]:
            - generic [ref=e285]:
              - generic [ref=e286]:
                - generic [ref=e287]: PROFESSIONAL
                - generic [ref=e288]:
                  - button "Edit Plan" [ref=e289]
                  - button "Delete Plan" [ref=e292]
              - heading "Professional Tier" [level=3] [ref=e296]
              - paragraph [ref=e297]: Complete HRMS suite with Payroll, Performance Appraisals, Training, and Analytics
              - generic [ref=e298]:
                - generic [ref=e299]: $99.00
                - generic [ref=e300]: / USD month
              - generic [ref=e301]:
                - generic [ref=e302]: Features & Limits
                - generic [ref=e303]:
                  - generic [ref=e304]: AUDIT LOGS
                  - generic [ref=e308]: "1"
                - generic [ref=e309]:
                  - generic [ref=e310]: CUSTOM ROLES
                  - generic [ref=e314]: "1"
                - generic [ref=e315]:
                  - generic [ref=e316]: MAX EMPLOYEES
                  - generic [ref=e320]: "100"
                - generic [ref=e321]:
                  - generic [ref=e322]: STORAGE LIMIT GB
                  - generic [ref=e326]: "50"
                - generic [ref=e327]:
                  - generic [ref=e328]: MAX DEPARTMENTS
                  - generic [ref=e332]: "25"
                - generic [ref=e333]:
                  - generic [ref=e334]: MAX CUSTOM ROLES
                  - generic [ref=e338]: "10"
                - generic [ref=e339]: + 12 additional features
            - generic [ref=e340]:
              - generic [ref=e341]: Version 1
              - generic [ref=e342]: Active
          - generic [ref=e343]:
            - generic [ref=e344]:
              - generic [ref=e345]:
                - generic [ref=e346]: ENTERPRISE
                - generic [ref=e347]:
                  - button "Edit Plan" [ref=e348]
                  - button "Delete Plan" [ref=e351]
              - heading "Enterprise Tier" [level=3] [ref=e355]
              - paragraph [ref=e356]: Uncapped enterprise edition with ATS Recruitment, Grievances, Exits, API & SSO
              - generic [ref=e357]:
                - generic [ref=e358]: $299.00
                - generic [ref=e359]: / USD month
              - generic [ref=e360]:
                - generic [ref=e361]: Features & Limits
                - generic [ref=e362]:
                  - generic [ref=e363]: SHIFT MANAGEMENT
                  - generic [ref=e367]: "1"
                - generic [ref=e368]:
                  - generic [ref=e369]: LEAVE MANAGEMENT
                  - generic [ref=e373]: "1"
                - generic [ref=e374]:
                  - generic [ref=e375]: PAYROLL MANAGEMENT
                  - generic [ref=e379]: "1"
                - generic [ref=e380]:
                  - generic [ref=e381]: RECRUITMENT MANAGEMENT
                  - generic [ref=e385]: "1"
                - generic [ref=e386]:
                  - generic [ref=e387]: PERFORMANCE MANAGEMENT
                  - generic [ref=e391]: "1"
                - generic [ref=e392]:
                  - generic [ref=e393]: TRAINING MANAGEMENT
                  - generic [ref=e397]: "1"
                - generic [ref=e398]: + 17 additional features
            - generic [ref=e399]:
              - generic [ref=e400]: Version 1
              - generic [ref=e401]: Active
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
  37  |   await subscriptionpage.clicknewsubscriptionbutton();
  38  |   await expect(subscriptionpage.newsubsciptionpageheader).toBeVisible();
  39  |   const subscriptioncreationpageheader = await subscriptionpage.newsubsciptionpageheader.textContent();
> 40  |   console.log("Subscription Creation Page Content:", subscriptioncreationpageheader);
      |                          ^ TypeError: subscriptionpage.clicknewsubscriptionbutton is not a function
  41  | });
  42  | 
  43  | When('user enters the subscription plancode {string}', async ({}, plancode) => {
  44  |   await subscriptionpage.entersubscriptionplancode(plancode);
  45  | });
  46  | 
  47  | When('user enters the Displayname {string}', async ({}, Displayname) => {
  48  |   await subscriptionpage.entersubscriptiondisplayname(Displayname);
  49  | });
  50  | 
  51  | When('user enters the monthly price {string}', async ({}, monthlyprice) => {
  52  |   await subscriptionpage.entersubscriptionmonthlyprice(monthlyprice);
  53  | });
  54  | 
  55  | When('user enters the currency {string}', async ({}, currency) => {
  56  |   await subscriptionpage.entersubscriptioncurrency(currency);
  57  | });
  58  | 
  59  | When('user enters the Descriptionname {string}', async ({}, Descriptionname) => {
  60  |   await subscriptionpage.entersubscriptiondescription(Descriptionname);
  61  | });
  62  | 
  63  | When('user enters the subscription status {string}', async ({}, subscriptionstatus) => {
  64  |   await subscriptionpage.entersubscriptionstatus(subscriptionstatus);  
  65  | });
  66  | 
  67  | Then('user validates the subscription created with status {string}', async ({}, status) => {
  68  |   await subscriptionpage.clickcreateplanbutton();
  69  |   if(status=="failure"){
  70  |     const validationmessage = await subscriptionpage.plancodefield.evaluate((el) => el.validationMessage);
  71  |     console.log("Validation Message:", validationmessage);
  72  |     expect(validationmessage).toBe("Please fill out this field.");
  73  |   }
  74  |   else{
  75  |     await expect(subscriptionpage.successmessage).toBeVisible();
  76  |     const successmessage = await subscriptionpage.successmessage.textContent();
  77  |     console.log("Success Message:", successmessage);
  78  |   }
  79  | 
  80  | });
  81  | 
  82  | Given('user clicks edit button and validates the subscription edit page content', async ({}) => {
  83  |   await subscriptionpage.clickeditplanbutton()
  84  |   await expect(subscriptionpage.editheading).toBeVisible();
  85  |   const subscriptioneditpageheader = await subscriptionpage.editheading.textContent();
  86  |   console.log("Subscription Creation Page Content:", subscriptioneditpageheader);
  87  | 
  88  | });
  89  | 
  90  | Then('user validates the subscription updated with status {string}', async ({}, arg) => {
  91  |   await subscriptionpage.clicksavechangesbutton();
  92  |   if(status=="failure"){
  93  |     const validationmessage = await subscriptionpage.plancodefield.evaluate((el) => el.validationMessage);
  94  |     console.log("Validation Message:", validationmessage);
  95  |     expect(validationmessage).toBe("Please fill out this field.");
  96  |   }
  97  |   else{
  98  |     await expect(subscriptionpage.editsuccessmessage).toBeVisible();
  99  |     const successmessage = await subscriptionpage.editsuccessmessage.textContent();
  100 |     console.log("Success Message:", successmessage);
  101 |   }
  102 | 
  103 | });
  104 | 
  105 | When('user clicks delete button and validates the subscription delete confirmation message', async ({}) => {
  106 |  await subscriptionpage.clickdeleteplanbutton()
  107 | });
  108 | 
  109 | When('user cancel the  delete message subscription plan', async ({}) => {
  110 |     await subscriptionpage.clickcancelbutton()
  111 |  
  112 | });
  113 | 
  114 | When('user clicks on the confirm delete button and validates the subscription deleted confirmation message', async ({}) => {
  115 |   await subscriptionpage.clickdeleteplanbutton()
  116 |   await subscriptionpage.clickdeleteconfirmbutton()
  117 | });
  118 | 
  119 | Then('user validates the subscription deleted with status {string}', async ({}, arg) => {
  120 |  await expect(subscriptionpage.deletesucess).toBeVisible();
  121 |     const successmessage = await subscriptionpage.deletesucess.textContent();
  122 |     console.log("Success Message:", successmessage);
  123 | });
  124 | 
  125 | When('user clicks the Billing & MRR Overview tab', async ({}) => {
  126 |   await subscriptionpage.clickbillingtab()
  127 | });
  128 | 
  129 | Then('user validates the revenue telemetry section', async ({}) => {
  130 |   await expect(subscriptionpage.revenueheading).toBeVisible();
  131 |   const revenueheading = await subscriptionpage.revenueheading.textContent();
  132 |   console.log("Revenue Telemetry Section Heading:", revenueheading);
  133 | });
  134 | 
  135 | Then('user validates the billing card Monthly Recurring Revenue \\(MRR)', async ({}) => {
  136 |   await expect(subscriptionpage.billingcardmrr).toBeVisible();
  137 |   const billingcardmrr = await subscriptionpage.billingcardmrr.textContent();
  138 |   console.log("Billing Card Monthly Recurring Revenue (MRR):", billingcardmrr);
  139 | });
  140 | 
```