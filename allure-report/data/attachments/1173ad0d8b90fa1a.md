# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Subscription.feature.spec.js >> HRMS super Admin panel subscription management >> Verify Transactions and Invoices search and filters >> Example #1
- Location: .features-gen\features\Subscription.feature.spec.js:65:9

# Error details

```
ReferenceError: statusfilter is not defined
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
          - button "Refresh" [disabled] [ref=e124] [cursor=pointer]
        - generic [ref=e130]:
          - button "Subscription Tiers & Features" [ref=e131] [cursor=pointer]
          - button "Billing & MRR Overview" [ref=e132] [cursor=pointer]
          - button "Transactions & Invoices" [active] [ref=e133] [cursor=pointer]
        - generic [ref=e134]:
          - generic [ref=e135]:
            - generic [ref=e136]:
              - heading "Platform Transaction History" [level=2] [ref=e137]
              - paragraph [ref=e141]: Authoritative transaction audit log across all tenants, gateways, and checkout intents
            - generic [ref=e142]:
              - textbox "Search invoice or tenant..." [ref=e147]
              - combobox [ref=e148]:
                - option "All Statuses" [selected]
                - option "Success"
                - option "Pending"
                - option "Failed"
                - option "Refunded"
              - combobox [ref=e149]:
                - option "All Gateways" [selected]
                - option "Stripe"
                - option "Razorpay"
                - option "PayPal"
          - generic [ref=e150]:
            - paragraph [ref=e154]: No transactions recorded yet
            - paragraph [ref=e155]: Transactions will appear automatically as tenants subscribe or renew plans.
```

# Test source

```ts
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
  197 | 
  198 | Then('user validates the empty transaction message', async ({}) => {
  199 |   await expect(subscriptionpage.notransactions).toBeVisible();
  200 |   const notransactionsmessage = await subscriptionpage.notransactions.textContent();
  201 |   console.log("Empty Transaction Message:", notransactionsmessage);
  202 | });
  203 | 
  204 | When('user searches the transaction INV-{int}  {string}', async ({}, searchinvoice, arg1) => {
  205 |   await subscriptionpage.entersearchinvoice(searchinvoice);
  206 |   await expect(subscriptionpage.searchinvoice).toHaveValue(searchinvoice);
  207 |  const searchinvoicevalue = await subscriptionpage.searchinvoice.inputValue();
  208 |   console.log("Searched Invoice Value:", searchinvoicevalue);
  209 | });
  210 | 
  211 | When('user searches the transaction  {string}', async ({}, arg) => {
> 212 |  await subscriptionpage.selectstatusfilter(statusfilter);
      |                                            ^ ReferenceError: statusfilter is not defined
  213 |   const expectedstatusfilter = await subscriptionpage.statusfilterdropdown.textContent();
  214 |   const actualstatusfilter = await subscriptionpage.pagecontent.textContent();
  215 | });
  216 | 
  217 | 
  218 | When('user selects every status filter option {string}', async ({}, statusfilter) => {
  219 |   await subscriptionpage.selectstatusfilter(statusfilter);
  220 |   const expectedstatusfilter = await subscriptionpage.statusfilterdropdown.textContent();
  221 |   const actualstatusfilter = await subscriptionpage.pagecontent.textContent();
  222 | 
  223 | console.log("Selected Status Filter Option:", statusfilter);
  224 | console.log("Actual Page Content:", actualstatusfilter);
  225 | 
  226 | if (actualstatusfilter?.includes("No transactions")) {
  227 |     console.log("No transactions available for this status filter.");
  228 | } else {
  229 |     console.log("Status filter content displayed successfully.");
  230 | }
  231 | 
  232 | });
  233 | 
  234 | 
  235 | When('user selects every gateway filter option {string}', async ({}, gatewayfilter) => {
  236 |   await subscriptionpage.selectgatewayfilter(gatewayfilter);
  237 |   const actualgatewayfilter = await subscriptionpage.pagecontent.textContent();
  238 | 
  239 | console.log("Selected Gateway Filter Option:", gatewayfilter);
  240 | console.log("Actual Page Content:", actualgatewayfilter);
  241 | 
  242 | if (actualgatewayfilter?.includes("No transactions")) {
  243 |     console.log("No transactions available for this gateway filter.");
  244 | } else {
  245 |     console.log("Gateway filter content displayed successfully.");
  246 | }
  247 | });
  248 | 
  249 | When('user clicks the refresh button', async ({}) => {
  250 |   await subscriptionpage.refreshsubscriptionpage();
  251 | });
  252 |   
  253 | 
  254 | When('user validates the transaction history with status {string}', async ({}, arg) => {
  255 | 
  256 | })
```