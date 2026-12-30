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
            - heading "Platform Support & Feedback Management" [level=1] [ref=e117]
            - paragraph [ref=e121]: Resolve tenant escalation tickets, monitor response turnaround, and capture feedback
          - button "Log Support Ticket" [ref=e122] [cursor=pointer]
        - generic [ref=e124]:
          - generic [ref=e126]:
            - text: Total Support Tickets
            - generic [ref=e127]: "0"
          - generic [ref=e132]:
            - text: Open Escalations
            - generic [ref=e133]: "0"
          - generic [ref=e139]:
            - text: Resolved Cases
            - generic [ref=e140]: "0"
        - generic [ref=e145]:
          - generic [ref=e146]:
            - heading "Tenant Support Tickets" [level=2] [ref=e147]
            - textbox "Search tickets..." [ref=e152]
          - generic [ref=e153]:
            - heading "No Support Tickets Active" [level=3] [ref=e158]
            - paragraph [ref=e159]: There are currently no outstanding escalation tickets from tenant organizations.
            - button "Create Ticket" [ref=e160] [cursor=pointer]
        - generic [ref=e163]:
          - generic [ref=e164]:
            - heading "Log Support Ticket" [level=3] [ref=e165]
            - button [ref=e166]
          - generic [ref=e170]:
            - generic [ref=e171]:
              - generic [ref=e172]: Organization Name
              - textbox "e.g. Acme Corp" [active] [ref=e173]
            - generic [ref=e174]:
              - generic [ref=e175]: Subject / Issue Summary
              - textbox "e.g. Database connection latency" [ref=e176]
            - generic [ref=e177]:
              - generic [ref=e178]:
                - generic [ref=e179]: Category
                - combobox [ref=e180]:
                  - option "General Support" [selected]
                  - option "Billing & Plans"
                  - option "Database / Isolation"
                  - option "Access / RBAC"
              - generic [ref=e181]:
                - generic [ref=e182]: Priority
                - combobox [ref=e183]:
                  - option "Low"
                  - option "Medium" [selected]
                  - option "High"
                  - option "Urgent"
            - generic [ref=e184]:
              - button "Cancel" [ref=e185]
              - button "Create Ticket" [ref=e186] [cursor=pointer]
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
  17  |    await expect(supportpage.page).toHaveURL(/support_feedback/)
  18  |   await expect(supportpage.supportbuttonheading).toBeVisible();
  19  |   const pageContent = await supportpage.supportbuttonheading.textContent();
  20  |   console.log("Support and Feedback Page Content:", pageContent);
  21  | });
  22  | 
  23  | When('user validates the summary cards details in support and feedback page menu', async ({}) => {
  24  |  await expect(supportpage.supportbuttonpagedetails).toBeVisible();
  25  |  const pageContent = await supportpage.supportbuttonpagedetails.textContent();
  26  |   console.log("Support and Feedback Page Summary Cards Content:", pageContent);
  27  | });
  28  | 
  29  | When('user clicks log support button', async ({}) => {
  30  |   await supportpage.verifycreatesupportticketbutton();
  31  | });
  32  | Then('user validates the log support page content', async ({}) => {
  33  |  await expect(supportpage.createsupportticketheader).toBeVisible();
  34  |  const pageContent = await supportpage.createsupportticketheader.textContent();
  35  |   console.log("Log Support Ticket Page Content:", pageContent);
  36  | });
  37  | 
  38  | When('user clicks the Log Support Ticket button', async ({}) => {
  39  |  await supportpage.verifycreatesupportticketbutton();
  40  | });
  41  | 
  42  | Then('user enters the organization name {string}', async ({}, organizationname) => {
  43  |   await supportpage.organisationname.fill(organizationname);
  44  | });
  45  | 
  46  | When('user enters the subject {string}', async ({}, subject) => {
  47  |   await supportpage.subjectname.fill(subject);
  48  | });
  49  | When('user selects the category {string}', async ({}, category) => {
  50  |   await supportpage.categorydropdown.selectOption(category);
  51  | });
  52  | 
  53  | 
  54  | When('user selects the priority {string}', async ({}, priority) => {
  55  |  await supportpage.prioritydropdown.selectOption(priority);
  56  | });
  57  | 
  58  | Then('user validates the support ticket creation message {string}', async ({}, ticketcreationstatus) => {
  59  |   await supportpage.createbutton.click();
  60  |   if (ticketcreationstatus === "failure") {
  61  |     const validationmessage = await supportpage.organisationname.evaluate((element) => element.validationMessage);
> 62  |     console.log("Validation Message:", validationmessage);
      |                                                      ^ Error: expect(received).toBe(expected) // Object.is equality
  63  |     expect(validationmessage).toBe("Please fill in this field.");
  64  |   }
  65  |   else {
  66  |     const successmessage = await supportpage.successmessage.textContent();
  67  |     console.log("Support Ticket Creation Success Message:", successmessage);
  68  |     expect(successmessage).toContain("Support ticket logged successfully");
  69  |   }
  70  | });
  71  | Then('user validates created support ticket reflected in the list', async ({}) => {
  72  |   const ticketRows = supportpage.pagevisible;
  73  |   const rowCount = await ticketRows.count();
  74  |   if (rowCount > 0) {
  75  |     await expect(ticketRows.first()).toBeVisible();
  76  |   }
  77  |   console.log("Support Tickets Available in Table:", rowCount);
  78  |   expect(rowCount).toBeGreaterThan(0);
  79  | });
  80  | 
  81  | Then('user validates Total Support Tickets count with page content', async ({}) => {
  82  |   const ticketRows = await supportpage.pagevisible;
  83  |   const rowCount = await ticketRows.count();
  84  |   if (rowCount > 0) {
  85  |     await expect(ticketRows.first()).toBeVisible();
  86  |   }
  87  |   await expect(supportpage.totalSupportTickets).toBeVisible();
  88  |   const summaryCount = Number((await supportpage.totalSupportTickets.textContent())?.trim());
  89  |   console.log("Total Support Tickets Count:", rowCount);
  90  |   expect(summaryCount).toBe(rowCount);
  91  | });
  92  | 
  93  | 
  94  | Then('user validates Open Escalations count with page content', async ({}) => {  // Step: Then user validates Open Escalations count with page content
  95  |   const rowCount = await supportpage.pagevisible.count();
  96  |   await expect(supportpage.openEscalations).toBeVisible();
  97  |   const summaryCount = Number((await supportpage.openEscalations.textContent())?.trim());
  98  |   console.log("Open Escalations Count:", rowCount);
  99  |   expect(summaryCount).toBe(rowCount);
  100 | });
  101 | 
  102 | Then('user validates Resolved Cases count with page content', async ({}) => {
  103 |   await expect(supportpage.resolvedCases).toBeVisible();
  104 |   const resolvedCount = Number((await supportpage.resolvedCases.textContent())?.trim());
  105 |   console.log("Resolved Cases Count:", resolvedCount);
  106 |   expect(resolvedCount).toBeGreaterThanOrEqual(0);
  107 | });
  108 | 
  109 | 
  110 | When('user search the support in search box {string}', async ({}, searchbox) => {
  111 |   await supportpage.searchTickets.fill(searchbox);
  112 | });
  113 | 
  114 | Then('user validates the searched support  details {string} in the table {string}', async ({}, searchText, status) => {
  115 |   await expect(supportpage.searchTickets).toHaveValue(searchText);
  116 | 
  117 |   if (status === "failure") {
  118 |     await expect(supportpage.searchTickets).toHaveValue("");
  119 |     return;
  120 |   }
  121 | 
  122 |   await expect(supportpage.pagevisible.filter({ hasText: searchText }).first()).toBeVisible();
  123 | });
  124 | //
  125 | 
  126 | 
```