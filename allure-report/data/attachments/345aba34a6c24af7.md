# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Useroles.feature.spec.js >> HRMS super Admin panel userandroles management >> Verify user and roles management page content >> Example #1
- Location: .features-gen\features\Useroles.feature.spec.js:13:9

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
          - generic [ref=e65]:
            - button "Users & Roles" [ref=e66] [cursor=pointer]
            - generic [ref=e76]:
              - link "User Directory" [ref=e77] [cursor=pointer]:
                - /url: /users/user-directory
              - link "Role Management" [ref=e84] [cursor=pointer]:
                - /url: /users/role
              - link "Permission Registry" [ref=e88] [cursor=pointer]:
                - /url: /users/permissions
          - link "Subscription & Billing" [ref=e94] [cursor=pointer]:
            - /url: /subscription_billing
          - link "Notification Templates" [ref=e100] [cursor=pointer]:
            - /url: /notification_templates
          - link "Analytics & Reports" [ref=e105] [cursor=pointer]:
            - /url: /analytics_reports
          - link "Support & Feedback" [ref=e109] [cursor=pointer]:
            - /url: /support_feedback
        - generic [ref=e115]:
          - generic [ref=e116]: Services Online
          - generic [ref=e119]: 13/13
      - generic [ref=e121]:
        - generic [ref=e122]:
          - generic [ref=e123]:
            - heading "Platform Users & RBAC Governance" [level=1] [ref=e124]
            - paragraph [ref=e130]: Administer global Super Admins, platform roles, and granular security permissions
          - generic [ref=e131]:
            - button "Refresh" [ref=e132] [cursor=pointer]
            - button "Add Platform User" [ref=e138] [cursor=pointer]
        - generic [ref=e140]:
          - generic [ref=e142]:
            - text: Total Platform Users
            - generic [ref=e143]: "0"
          - generic [ref=e151]:
            - text: Configured Roles
            - generic [ref=e152]: "5"
          - generic [ref=e157]:
            - text: System Permissions
            - generic [ref=e158]: "32"
        - generic [ref=e164]:
          - button "User Directory (0)" [ref=e165] [cursor=pointer]
          - button "Role Management (5)" [ref=e166] [cursor=pointer]
          - button "Permission Registry (32)" [ref=e167] [cursor=pointer]
        - generic [ref=e168]:
          - generic [ref=e169]:
            - textbox "Search email or phone..." [ref=e174]
            - combobox [ref=e176]:
              - option "All Statuses" [selected]
              - option "Active"
              - option "Inactive"
          - generic [ref=e177]:
            - heading "No Platform Users Found" [level=3] [ref=e182]
            - paragraph [ref=e183]: There are currently no platform users matching the query.
            - button "Add Platform User" [ref=e184] [cursor=pointer]
        - generic [ref=e187]:
          - generic [ref=e188]:
            - heading "Add Platform User" [level=3] [ref=e189]
            - button [ref=e190]
          - generic [ref=e194]:
            - generic [ref=e195]:
              - generic [ref=e196]: Email Address
              - textbox "admin@platform.io" [ref=e197]
            - generic [ref=e198]:
              - generic [ref=e199]: Initial Password
              - textbox "••••••••" [ref=e200]
            - generic [ref=e201]:
              - generic [ref=e202]: Phone (Optional)
              - textbox "+1 (555) 000-0000" [active] [ref=e203]
            - generic [ref=e204]:
              - generic [ref=e205]: Assigned Role
              - combobox [ref=e206]:
                - option "Default Admin" [selected]
                - option "SUPER_ADMIN"
                - option "TENANT_OWNER"
                - option "PLATFORM_ADMIN"
                - option "PLATFORM_SUPPORT"
                - option "BILLING_ADMIN"
            - generic [ref=e207]:
              - button "Cancel" [ref=e208]
              - button "Create User" [ref=e209] [cursor=pointer]
```