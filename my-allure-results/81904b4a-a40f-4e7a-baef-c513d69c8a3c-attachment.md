# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Suppotandfeedback.feature.spec.js >> HRMS super Admin panel supportanadfeedback >> Creating new support ticket >> Example #1
- Location: .features-gen\features\Suppotandfeedback.feature.spec.js:20:9

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Please fill in this field."
Received: "Please fill out this field."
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
          - generic [ref=e23]:
            - generic [ref=e24]: HRMS
            - generic [ref=e25]: Platform Super Admin
        - textbox "Search tenants, subscriptions, modules..." [ref=e30]
        - generic [ref=e31]:
          - generic [ref=e32]: Cluster Healthy
          - button "Notifications" [ref=e35] [cursor=pointer]
          - button "S superadmin@hrms.com Root Administrator" [ref=e40] [cursor=pointer]:
            - generic [ref=e41]: S
            - generic [ref=e42]:
              - generic [ref=e43]: superadmin@hrms.com
              - generic [ref=e44]: Root Administrator
    - generic [ref=e47]:
      - complementary [ref=e49]:
        - generic [ref=e50]:
          - generic [ref=e56]:
            - generic [ref=e57]: Super Admin
            - generic [ref=e58]: Platform Console
          - textbox "Search navigation..." [ref=e64]
        - generic [ref=e65]:
          - link "Global Dashboard" [ref=e66] [cursor=pointer]:
            - /url: /dashboard
          - link "Tenant Management" [ref=e73] [cursor=pointer]:
            - /url: /tenant
          - button "Users & Roles" [ref=e82] [cursor=pointer]
          - link "Subscription & Billing" [ref=e92] [cursor=pointer]:
            - /url: /subscription_billing
          - link "Notification Templates" [ref=e98] [cursor=pointer]:
            - /url: /notification_templates
          - link "Analytics & Reports" [ref=e103] [cursor=pointer]:
            - /url: /analytics_reports
          - link "Support & Feedback" [ref=e110] [cursor=pointer]:
            - /url: /support_feedback
        - generic [ref=e117]:
          - generic [ref=e118]: Services Online
          - generic [ref=e121]: 13/13
      - generic [ref=e123]:
        - generic [ref=e124]:
          - generic [ref=e125]:
            - heading "Platform Support & Feedback Management" [level=1] [ref=e126]
            - paragraph [ref=e131]: Resolve tenant escalation tickets, monitor response turnaround, and capture feedback
          - button "Log Support Ticket" [ref=e132] [cursor=pointer]
        - generic [ref=e136]:
          - generic [ref=e138]:
            - text: Total Support Tickets
            - generic [ref=e139]: "0"
          - generic [ref=e144]:
            - text: Open Escalations
            - generic [ref=e145]: "0"
          - generic [ref=e151]:
            - text: Resolved Cases
            - generic [ref=e152]: "0"
        - generic [ref=e157]:
          - generic [ref=e158]:
            - heading "Tenant Support Tickets" [level=2] [ref=e159]
            - textbox "Search tickets..." [ref=e164]
          - generic [ref=e165]:
            - heading "No Support Tickets Active" [level=3] [ref=e171]
            - paragraph [ref=e172]: There are currently no outstanding escalation tickets from tenant organizations.
            - button "Create Ticket" [ref=e173] [cursor=pointer]
        - generic [ref=e178]:
          - generic [ref=e179]:
            - heading "Log Support Ticket" [level=3] [ref=e180]
            - button [ref=e181]
          - generic [ref=e185]:
            - generic [ref=e186]:
              - generic [ref=e187]: Organization Name
              - textbox "e.g. Acme Corp" [active] [ref=e188]
            - generic [ref=e189]:
              - generic [ref=e190]: Subject / Issue Summary
              - textbox "e.g. Database connection latency" [ref=e191]
            - generic [ref=e192]:
              - generic [ref=e193]:
                - generic [ref=e194]: Category
                - combobox [ref=e195]:
                  - option "General Support" [selected]
                  - option "Billing & Plans"
                  - option "Database / Isolation"
                  - option "Access / RBAC"
              - generic [ref=e196]:
                - generic [ref=e197]: Priority
                - combobox [ref=e198]:
                  - option "Low"
                  - option "Medium" [selected]
                  - option "High"
                  - option "Urgent"
            - generic [ref=e199]:
              - button "Cancel" [ref=e200]
              - button "Create Ticket" [ref=e201] [cursor=pointer]
```

# Test source

```ts
  1   | import { createBdd } from "playwright-bdd";
  2   | import { expect } from "allure-playwright";
  3   | import { Supportpage } from "../pages/supportpage.js";
  4   | const { Given, When, Then, Before } = createBdd();
  5   | 
  6   | /** @type {Supportpage} */
  7   | let supportpage;
  8   | 
  9   | Before(async ({ page }) => {
  10  |   supportpage = new Supportpage(page);
  11  | });
  12  | When('user navigates to supportandfeedback page', async ({}) => {
  13  |     await supportpage.verifysupportbutton();
  14  | });
  15  | 
  16  | Then('user validates the support and feedback page content', async ({}) => {
  17  |   await expect(supportpage.supportbuttonheading).toBeVisible();
  18  |   const pageContent = await supportpage.supportbuttonheading.textContent();
  19  |   console.log("Support and Feedback Page Content:", pageContent);
  20  | });
  21  | 
  22  | When('user validates the summary cards details in support and feedback page menu', async ({}) => {
  23  |  await expect(supportpage.supportbuttonpagedetails).toBeVisible();
  24  |  const pageContent = await supportpage.supportbuttonpagedetails.textContent();
  25  |   console.log("Support and Feedback Page Summary Cards Content:", pageContent);
  26  | });
  27  | 
  28  | When('user clicks log support button', async ({}) => {
  29  |   await supportpage.verifycreatesupportticketbutton();
  30  | });
  31  | Then('user validates the log support page content', async ({}) => {
  32  |  await expect(supportpage.createsupportticketheader).toBeVisible();
  33  |  const pageContent = await supportpage.createsupportticketheader.textContent();
  34  |   console.log("Log Support Ticket Page Content:", pageContent);
  35  | });
  36  | 
  37  | When('user clicks the Log Support Ticket button', async ({}) => {
  38  |  await supportpage.verifycreatesupportticketbutton();
  39  | });
  40  | 
  41  | Then('user enters the organization name {string}', async ({}, organizationname) => {
  42  |   await supportpage.organisationname.fill(organizationname);
  43  | });
  44  | 
  45  | When('user enters the subject {string}', async ({}, subject) => {
  46  |   await supportpage.subjectname.fill(subject);
  47  | });
  48  | When('user selects the category {string}', async ({}, category) => {
  49  |   await supportpage.categorydropdown.selectOption(category);
  50  | });
  51  | 
  52  | 
  53  | When('user selects the priority {string}', async ({}, priority) => {
  54  |  await supportpage.prioritydropdown.selectOption(priority);
  55  | });
  56  | 
  57  | Then('user validates the support ticket creation message {string}', async ({}, ticketcreationstatus) => {
  58  |   await supportpage.createbutton.click();
  59  |   if (ticketcreationstatus === "failure") {
  60  |     const validationmessage = await supportpage.organisationname.evaluate((element) => element.validationMessage);
  61  |     console.log("Validation Message:", validationmessage);
> 62  |     expect(validationmessage).toBe("Please fill in this field.");
      |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  63  |   }
  64  |   else {
  65  |     const successmessage = await supportpage.successmessage.textContent();
  66  |     console.log("Support Ticket Creation Success Message:", successmessage);
  67  |     expect(successmessage).toContain("Support ticket logged successfully");
  68  |   }
  69  | });
  70  | Then('user validates created support ticket reflected in the list', async ({}) => {
  71  |   const ticketRows = supportpage.pagevisible;
  72  |   const rowCount = await ticketRows.count();
  73  |   if (rowCount > 0) {
  74  |     await expect(ticketRows.first()).toBeVisible();
  75  |   }
  76  |   console.log("Support Tickets Available in Table:", rowCount);
  77  |   expect(rowCount).toBeGreaterThan(0);
  78  | });
  79  | 
  80  | Then('user validates Total Support Tickets count with page content', async ({}) => {
  81  |   const ticketRows = await supportpage.pagevisible;
  82  |   const rowCount = await ticketRows.count();
  83  |   if (rowCount > 0) {
  84  |     await expect(ticketRows.first()).toBeVisible();
  85  |   }
  86  |   await expect(supportpage.totalSupportTickets).toBeVisible();
  87  |   const summaryCount = Number((await supportpage.totalSupportTickets.textContent())?.trim());
  88  |   console.log("Total Support Tickets Count:", rowCount);
  89  |   expect(summaryCount).toBe(rowCount);
  90  | });
  91  | 
  92  | 
  93  | Then('user validates Open Escalations count with page content', async ({}) => {  // Step: Then user validates Open Escalations count with page content
  94  |   const rowCount = await supportpage.pagevisible.count();
  95  |   await expect(supportpage.openEscalations).toBeVisible();
  96  |   const summaryCount = Number((await supportpage.openEscalations.textContent())?.trim());
  97  |   console.log("Open Escalations Count:", rowCount);
  98  |   expect(summaryCount).toBe(rowCount);
  99  | });
  100 | 
  101 | Then('user validates Resolved Cases count with page content', async ({}) => {
  102 |   await expect(supportpage.resolvedCases).toBeVisible();
  103 |   const resolvedCount = Number((await supportpage.resolvedCases.textContent())?.trim());
  104 |   console.log("Resolved Cases Count:", resolvedCount);
  105 |   expect(resolvedCount).toBeGreaterThanOrEqual(0);
  106 | });
  107 | 
  108 | 
  109 | When('user search the support in search box {string}', async ({}, searchbox) => {
  110 |   await supportpage.searchTickets.fill(searchbox);
  111 | });
  112 | 
  113 | Then('user validates the searched support  details {string} in the table {string}', async ({}, searchText, status) => {
  114 |   await expect(supportpage.searchTickets).toHaveValue(searchText);
  115 | 
  116 |   if (status === "failure") {
  117 |     await expect(supportpage.searchTickets).toHaveValue("");
  118 |     return;
  119 |   }
  120 | 
  121 |   await expect(supportpage.pagevisible.filter({ hasText: searchText }).first()).toBeVisible();
  122 | });
  123 | //
  124 | When('user clicks the sms template tab and validates the sms template page content', async ({}) => {
  125 |  
  126 | });
  127 | 
  128 | Then('user should see sms template table with all columns', async ({}) => {
  129 |  
  130 | });
  131 | 
  132 | When('user verifies the new template button is available', async ({}) => {
  133 |   
  134 | });
  135 | 
  136 | Then('user validates SMS settings {string}', async ({}, arg) => {
  137 |  
  138 | });
  139 | 
  140 | Then('user validates storage settings {string}', async ({}, arg) => {
  141 |   
  142 | });
  143 | 
```