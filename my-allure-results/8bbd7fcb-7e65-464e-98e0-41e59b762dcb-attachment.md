# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Suppotandfeedback.feature.spec.js >> HRMS super Admin panel userandroles management >> Verify Total Support Tickets count with page content
- Location: .features-gen\features\Suppotandfeedback.feature.spec.js:44:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('table tbody tr').first()
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('table tbody tr').first() with timeout 5000ms
  - waiting for locator('table tbody tr').first()
  - Target page, context or browser has been closed

```

```yaml
- region "Notifications Alt+T"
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
  - link "Subscription & Billing":
    - /url: /subscription_billing
  - link "Notification Templates":
    - /url: /notification_templates
  - link "Analytics & Reports":
    - /url: /analytics_reports
  - link "Support & Feedback":
    - /url: /support_feedback
  - text: Services Online 13/13
- heading "Platform Support & Feedback Management" [level=1]
- paragraph: Resolve tenant escalation tickets, monitor response turnaround, and capture feedback
- button "Log Support Ticket"
- text: Total Support Tickets 0 Open Escalations 0 Resolved Cases 0
- heading "Tenant Support Tickets" [level=2]
- textbox "Search tickets..."
- heading "No Support Tickets Active" [level=3]
- paragraph: There are currently no outstanding escalation tickets from tenant organizations.
- button "Create Ticket"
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
  60  |     const validationmessage = await supportpage.successmessage.textContent();
  61  |     console.log("Validation Message:", validationmessage);
  62  |     expect(validationmessage).toContain("Please fill out this field.");
  63  |   }
  64  |   else {
  65  |     const successmessage = await supportpage.successmessage.textContent();
  66  |     console.log("Support Ticket Creation Success Message:", successmessage);
  67  |     expect(successmessage).toContain("Support ticket logged successfully");
  68  |   }
  69  | });
  70  | Then('user validates created support ticket reflected in the list', async ({}) => {
  71  |   const ticketRows = await supportpage.pagevisible.textContent;
  72  |   await expect(ticketRows.first()).toBeVisible();
  73  |   const rowCount = await ticketRows.count();
  74  |   console.log("Support Tickets Available in Table:", rowCount);
  75  |   expect(rowCount).toBeGreaterThan(0);
  76  | });
  77  | 
  78  | Then('user validates Total Support Tickets count with page content', async ({}) => {
  79  |   const ticketRows = await supportpage.pagevisible;
> 80  |   await expect(ticketRows.first()).toBeVisible();
      |                                    ^ Error: expect(locator).toBeVisible() failed
  81  |   const rowCount = await ticketRows.count();
  82  |   console.log("Total Support Tickets Count:", rowCount);
  83  |   expect(rowCount).toBeGreaterThan(0);
  84  | });
  85  | 
  86  | 
  87  | Then('user validates Open Escalations count with page content', async ({}) => {  // Step: Then user validates Open Escalations count with page content
  88  |  await expect(supportpage.pagevisible).toBeVisible();
  89  |   const rowCount = await supportpage.pagevisible.count();
  90  |   console.log("Open Escalations Count:", rowCount);
  91  |   expect(rowCount).toBeGreaterThan(0); 
  92  | });
  93  | 
  94  | Then('user validates Resolved Cases count with page content', async ({}) => {
  95  |   await expect(supportpage.pagevisible).toBeVisible();
  96  |   if (await supportpage.pagevisible.count() === 0) {
  97  |     console.log("No resolved cases found.");
  98  |   } 
  99  |   else {
  100 |     const rowCount = await supportpage.pagevisible.count();
  101 |     console.log("Resolved Cases Count:", rowCount);
  102 |     expect(rowCount).toBeGreaterThan(0);
  103 |   }
  104 | });
  105 | 
  106 | When('user clicks the sms template tab and validates the sms template page content', async ({}) => {
  107 |  
  108 | });
  109 | 
  110 | Then('user should see sms template table with all columns', async ({}) => {
  111 |  
  112 | });
  113 | 
  114 | When('user verifies the new template button is available', async ({}) => {
  115 |   
  116 | });
  117 | 
  118 | Then('user validates SMS settings {string}', async ({}, arg) => {
  119 |  
  120 | });
  121 | 
  122 | Then('user validates storage settings {string}', async ({}, arg) => {
  123 |   
  124 | });
  125 | 
```