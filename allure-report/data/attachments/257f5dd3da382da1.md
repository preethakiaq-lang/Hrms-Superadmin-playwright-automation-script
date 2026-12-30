# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Notification.feature.spec.js >> HRMS super Admin panel Notification module >> Verify notification template edit option >> Example #2
- Location: .features-gen\features\Notification.feature.spec.js:69:9

# Error details

```
Error: locator.click: SyntaxError: Failed to execute 'evaluate' on 'Document': The string '//button[@class='p-1 text-slate-400 hover:text-slate-700 rounded'])' is not a valid XPath expression.
    at Object.queryAll (<anonymous>:6481:25)
    at InjectedScript._queryEngineAll (<anonymous>:7241:49)
    at InjectedScript.querySelectorAll (<anonymous>:7228:30)
    at eval (eval at evaluate (:370:30), <anonymous>:2:42)
    at UtilityScript.evaluate (<anonymous>:372:16)
    at UtilityScript.<anonymous> (<anonymous>:1:44)
Call log:
  - waiting for locator('//button[@class=\'p-1 text-slate-400 hover:text-slate-700 rounded\'])')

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
          - link "Subscription & Billing" [ref=e87] [cursor=pointer]:
            - /url: /subscription_billing
          - link "Notification Templates" [active] [ref=e93] [cursor=pointer]:
            - /url: /notification_templates
          - link "Analytics & Reports" [ref=e98] [cursor=pointer]:
            - /url: /analytics_reports
          - link "Support & Feedback" [ref=e102] [cursor=pointer]:
            - /url: /support_feedback
        - generic [ref=e108]:
          - generic [ref=e109]: Services Online
          - generic [ref=e112]: 13/13
      - generic [ref=e115]:
        - generic [ref=e116]:
          - generic [ref=e117]:
            - heading "Notification & Document Templates" [level=1] [ref=e118]
            - paragraph [ref=e122]: Configure system-wide message templates and dynamic token injections for automated communications
          - button "New Template" [ref=e123] [cursor=pointer]
        - generic [ref=e125]:
          - button "Email Templates" [ref=e126] [cursor=pointer]
          - button "SMS Templates" [ref=e130] [cursor=pointer]
        - textbox "Search templates..." [ref=e138]
        - generic [ref=e139]:
          - generic [ref=e140]:
            - generic [ref=e141]:
              - generic [ref=e142]:
                - generic [ref=e143]: Onboarding
                - generic [ref=e144]:
                  - button "Active" [ref=e145]
                  - button [ref=e149]
                  - button [ref=e152]
              - heading "Welcome & Credentials Dispatch" [level=3] [ref=e156]
              - paragraph [ref=e157]: "Subject: Welcome to {{company_name}} - Your HRMS Portal Credentials"
              - generic [ref=e158]: "Hello {{employee_name}}, Your account has been created for {{company_name}} HRMS portal. Login URL: {{login_url}} Temporary Password: {{temporary_password}} Please change your password on initial sign in."
              - generic [ref=e159]:
                - generic [ref=e160]: "{{employee_name}}"
                - generic [ref=e161]: "{{company_name}}"
                - generic [ref=e162]: "{{login_url}}"
                - generic [ref=e163]: "{{temporary_password}}"
            - generic [ref=e164]:
              - generic [ref=e165]: "Channel: EMAIL"
              - generic [ref=e166]: 12/29/2026
          - generic [ref=e167]:
            - generic [ref=e168]:
              - generic [ref=e169]:
                - generic [ref=e170]: Authentication
                - generic [ref=e171]:
                  - button "Active" [ref=e172]
                  - button [ref=e176]
                  - button [ref=e179]
              - heading "Security OTP Verification" [level=3] [ref=e183]
              - paragraph [ref=e184]: "Subject: Your HRMS Platform Verification OTP: {{otp_code}}"
              - generic [ref=e185]: "Hello {{employee_name}}, Your verification OTP is {{otp_code}}. This code is valid for 10 minutes. Do not share this code with anyone."
              - generic [ref=e186]:
                - generic [ref=e187]: "{{employee_name}}"
                - generic [ref=e188]: "{{otp_code}}"
            - generic [ref=e189]:
              - generic [ref=e190]: "Channel: EMAIL"
              - generic [ref=e191]: 12/29/2026
          - generic [ref=e192]:
            - generic [ref=e193]:
              - generic [ref=e194]:
                - generic [ref=e195]: Payroll
                - generic [ref=e196]:
                  - button "Active" [ref=e197]
                  - button [ref=e201]
                  - button [ref=e204]
              - heading "Payslip Generation Notification" [level=3] [ref=e208]
              - paragraph [ref=e209]: "Subject: Your Payslip for {{month}} {{year}} is Ready"
              - generic [ref=e210]: "Hello {{employee_name}}, Your payslip for {{month}} {{year}} is now available for download. View payslip: {{payslip_url}}"
              - generic [ref=e211]:
                - generic [ref=e212]: "{{employee_name}}"
                - generic [ref=e213]: "{{month}}"
                - generic [ref=e214]: "{{year}}"
                - generic [ref=e215]: "{{payslip_url}}"
            - generic [ref=e216]:
              - generic [ref=e217]: "Channel: EMAIL"
              - generic [ref=e218]: 12/29/2026
```