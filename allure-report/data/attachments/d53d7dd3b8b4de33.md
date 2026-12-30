# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Subscription.feature.spec.js >> HRMS super Admin panel subscription management >> Verify Transactions and Invoices search and filters >> Example #1
- Location: .features-gen\features\Subscription.feature.spec.js:64:9

# Error details

```
Test timeout of 60000ms exceeded.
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
          - generic [ref=e12]:
            - generic [ref=e13]: HRMS
            - generic [ref=e14]: Platform Super Admin
        - textbox "Search tenants, subscriptions, modules..." [ref=e19]
        - generic [ref=e20]:
          - generic [ref=e21]: Cluster Healthy
          - button "Notifications" [ref=e24] [cursor=pointer]
          - button "S superadmin@hrms.com Root Administrator" [ref=e29] [cursor=pointer]:
            - generic [ref=e30]: S
            - generic [ref=e31]:
              - generic [ref=e32]: superadmin@hrms.com
              - generic [ref=e33]: Root Administrator
    - generic [ref=e36]:
      - complementary [ref=e38]:
        - generic [ref=e39]:
          - generic [ref=e45]:
            - generic [ref=e46]: Super Admin
            - generic [ref=e47]: Platform Console
          - textbox "Search navigation..." [ref=e53]
        - generic [ref=e54]:
          - link "Global Dashboard" [ref=e55] [cursor=pointer]:
            - /url: /dashboard
          - link "Tenant Management" [ref=e62] [cursor=pointer]:
            - /url: /tenant
          - button "Users & Roles" [ref=e71] [cursor=pointer]
          - link "Subscription & Billing" [ref=e81] [cursor=pointer]:
            - /url: /subscription_billing
          - link "Notification Templates" [ref=e87] [cursor=pointer]:
            - /url: /notification_templates
          - link "Analytics & Reports" [ref=e92] [cursor=pointer]:
            - /url: /analytics_reports
          - link "Support & Feedback" [ref=e99] [cursor=pointer]:
            - /url: /support_feedback
        - generic [ref=e106]:
          - generic [ref=e107]: Services Online
          - generic [ref=e110]: 13/13
      - generic [ref=e112]:
        - generic [ref=e113]:
          - generic [ref=e114]:
            - heading "Subscription & Plan Management" [level=1] [ref=e115]
            - paragraph [ref=e120]: Configure subscription tiers, manage real-time billing transactions, and inspect platform telemetry
          - button "Refresh" [ref=e122] [cursor=pointer]
        - generic [ref=e128]:
          - button "Subscription Tiers & Features" [ref=e129] [cursor=pointer]
          - button "Billing & MRR Overview" [ref=e130] [cursor=pointer]
          - button "Transactions & Invoices" [active] [ref=e131] [cursor=pointer]
        - generic [ref=e132]:
          - generic [ref=e133]:
            - generic [ref=e134]:
              - heading "Platform Transaction History" [level=2] [ref=e135]
              - paragraph [ref=e140]: Authoritative transaction audit log across all tenants, gateways, and checkout intents
            - generic [ref=e141]:
              - textbox "Search invoice or tenant..." [ref=e146]
              - combobox [ref=e147]:
                - option "All Statuses" [selected]
                - option "Success"
                - option "Pending"
                - option "Failed"
                - option "Refunded"
              - combobox [ref=e148]:
                - option "All Gateways" [selected]
                - option "Stripe"
                - option "Razorpay"
                - option "PayPal"
          - generic [ref=e149]:
            - paragraph [ref=e154]: No transactions recorded yet
            - paragraph [ref=e155]: Transactions will appear automatically as tenants subscribe or renew plans.
```