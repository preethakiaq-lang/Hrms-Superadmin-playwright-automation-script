# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Profile.feature.spec.js >> HRMS super Admin panel profile management >> Verify and update SMS Configuration >> Example #1
- Location: .features-gen\features\Profile.feature.spec.js:50:9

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
      - generic [ref=e104]:
        - generic [ref=e105]:
          - generic [ref=e106]:
            - heading "System Settings & Configuration" [level=1] [ref=e107]
            - paragraph [ref=e108]: Platform–wide system parameters and integrations
          - button "Reset to Defaults" [ref=e109] [cursor=pointer]
        - generic [ref=e113]:
          - button "Platform" [ref=e114] [cursor=pointer]
          - button "Email (SMTP)" [ref=e115] [cursor=pointer]
          - button "SMS" [ref=e116] [cursor=pointer]
          - button "Payment" [ref=e117] [cursor=pointer]
          - button "Branding" [ref=e118] [cursor=pointer]
          - button "Storage" [ref=e119] [cursor=pointer]
          - button "System" [ref=e120] [cursor=pointer]
        - generic [ref=e121]:
          - heading "SMS Configuration" [level=2] [ref=e122]
          - paragraph [ref=e123]: Configure SMS gateway for sending notifications
          - generic [ref=e124]:
            - generic [ref=e125]:
              - text: SMS Provider
              - textbox "SMS Provider" [ref=e126]: Twilio
            - generic [ref=e127]:
              - text: Sender Phone Number
              - textbox "Sender Phone Number" [ref=e128]: abc
            - generic [ref=e129]:
              - text: Account SID
              - textbox "Account SID" [ref=e130]:
                - /placeholder: AC................................
            - generic [ref=e131]:
              - text: Auth Token
              - textbox "Auth Token" [active] [ref=e132]:
                - /placeholder: "********"
          - generic [ref=e133]:
            - generic [ref=e134]:
              - heading "Enable SMS Notifications" [level=3] [ref=e135]
              - paragraph [ref=e136]: Allow system to send SMS messages
            - checkbox [checked] [ref=e138]
          - generic [ref=e141]:
            - button "Save SMS Settings" [ref=e142] [cursor=pointer]
            - button "Send Test Email" [ref=e147] [cursor=pointer]
```