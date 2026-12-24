# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Useroles.feature.spec.js >> HRMS super Admin panel userandroles management >> Verify userrole permission directories
- Location: .features-gen\features\Useroles.feature.spec.js:70:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('//h3[@class=\'text-sm font-bold text-slate-800 mb-1\']')
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('//h3[@class=\'text-sm font-bold text-slate-800 mb-1\']') with timeout 5000ms
  - waiting for locator('//h3[@class=\'text-sm font-bold text-slate-800 mb-1\']')
  - Target page, context or browser has been closed

```

```yaml
- region "Notifications Alt+T":
  - alert:
    - img
    - text: Welcome back, Super Admin!
    - button "close"
    - progressbar "notification timer"
- navigation:
  - button "Toggle Sidebar"
  - text: HRMS Platform Super Admin
  - textbox "Search tenants, subscriptions, modules..."
  - text: Cluster Healthy
  - button "Notifications"
  - button "S superadmin@hrms.com Root Administrator"
- complementary:
  - text: Super Admin Platform Console
  - textbox "Search navigation..."
  - link "Global Dashboard":
    - /url: /dashboard
  - link "Tenant Management":
    - /url: /tenant
  - button "Users & Roles"
  - link "User Directory":
    - /url: /users/user-directory
  - link "Role Management":
    - /url: /users/role
  - link "Permission Registry":
    - /url: /users/permissions
  - link "Subscription & Billing":
    - /url: /subscription_billing
  - link "Notification Templates":
    - /url: /notification_templates
  - link "Analytics & Reports":
    - /url: /analytics_reports
  - link "Support & Feedback":
    - /url: /support_feedback
  - text: Services Online 13/13
- heading "Platform Users & RBAC Governance" [level=1]
- paragraph: Administer global Super Admins, platform roles, and granular security permissions
- button "Refresh" [disabled]
- button "Add Platform User"
- text: Total Platform Users 0 Configured Roles 0 System Permissions 32
- button "User Directory (0)"
- button "Role Management (0)"
- button "Permission Registry (32)"
- textbox "Search email or phone..."
- combobox:
  - option "All Statuses" [selected]
  - option "Active"
  - option "Inactive"
- table:
  - rowgroup:
    - row "User Identity Organization / Tenant User Type Status Last Login Created At Actions":
      - columnheader "User Identity"
      - columnheader "Organization / Tenant"
      - columnheader "User Type"
      - columnheader "Status"
      - columnheader "Last Login"
      - columnheader "Created At"
      - columnheader "Actions"
  - rowgroup
```

```
Error: browserContext.close: Target page, context or browser has been closed
```