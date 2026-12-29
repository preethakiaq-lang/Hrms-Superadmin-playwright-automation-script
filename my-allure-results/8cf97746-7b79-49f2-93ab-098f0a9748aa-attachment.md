# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Subscription.feature.spec.js >> HRMS super Admin panel subscription management >> Verify Transactions and Invoices search and filters >> Example #1
- Location: .features-gen\features\Subscription.feature.spec.js:56:9

# Error details

```
Test timeout of 30000ms exceeded.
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
          - link "Global Dashboard" [ref=e52] [cursor=pointer]:
            - /url: /dashboard
          - link "Tenant Management" [ref=e59] [cursor=pointer]:
            - /url: /tenant
          - button "Users & Roles" [ref=e66] [cursor=pointer]
          - link "Subscription & Billing" [ref=e76] [cursor=pointer]:
            - /url: /subscription_billing
          - link "Notification Templates" [ref=e82] [cursor=pointer]:
            - /url: /notification_templates
          - link "Analytics & Reports" [ref=e87] [cursor=pointer]:
            - /url: /analytics_reports
          - link "Support & Feedback" [ref=e91] [cursor=pointer]:
            - /url: /support_feedback
        - generic [ref=e97]:
          - generic [ref=e98]: Services Online
          - generic [ref=e101]: 13/13
      - generic [ref=e103]:
        - generic [ref=e104]:
          - generic [ref=e105]:
            - heading "Subscription & Plan Management" [level=1] [ref=e106]
            - paragraph [ref=e111]: Configure subscription tiers, manage real-time billing transactions, and inspect platform telemetry
          - button "Refresh" [ref=e113] [cursor=pointer]
        - generic [ref=e119]:
          - button "Subscription Tiers & Features" [ref=e120] [cursor=pointer]
          - button "Billing & MRR Overview" [ref=e121] [cursor=pointer]
          - button "Transactions & Invoices" [active] [ref=e122] [cursor=pointer]
        - generic [ref=e123]:
          - generic [ref=e124]:
            - generic [ref=e125]:
              - heading "Platform Transaction History" [level=2] [ref=e126]
              - paragraph [ref=e130]: Authoritative transaction audit log across all tenants, gateways, and checkout intents
            - generic [ref=e131]:
              - textbox "Search invoice or tenant..." [ref=e136]
              - combobox [ref=e137]:
                - option "All Statuses" [selected]
                - option "Success"
                - option "Pending"
                - option "Failed"
                - option "Refunded"
              - combobox [ref=e138]:
                - option "All Gateways" [selected]
                - option "Stripe"
                - option "Razorpay"
                - option "PayPal"
          - generic [ref=e139]:
            - paragraph [ref=e143]: No transactions recorded yet
            - paragraph [ref=e144]: Transactions will appear automatically as tenants subscribe or renew plans.
```