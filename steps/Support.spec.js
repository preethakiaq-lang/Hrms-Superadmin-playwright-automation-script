import { createBdd } from "playwright-bdd";
import { expect } from "allure-playwright";
import { Supportpage } from "../pages/supportpage.js";
const { Given, When, Then, Before } = createBdd();

/** @type {Supportpage} */
let supportpage;

Before(async ({ page }) => {
  supportpage = new Supportpage(page);
});
When('user navigates to supportandfeedback page', async ({}) => {
    await supportpage.verifysupportbutton();
});

Then('user validates the support and feedback page content', async ({}) => {
   await expect(supportpage.page).toHaveURL(/support_feedback/)
  await expect(supportpage.supportbuttonheading).toBeVisible();
  const pageContent = await supportpage.supportbuttonheading.textContent();
  console.log("Support and Feedback Page Content:", pageContent);
});

When('user validates the summary cards details in support and feedback page menu', async ({}) => {
 await expect(supportpage.supportbuttonpagedetails).toBeVisible();
 const pageContent = await supportpage.supportbuttonpagedetails.textContent();
  console.log("Support and Feedback Page Summary Cards Content:", pageContent);
});

When('user clicks log support button', async ({}) => {
  await supportpage.verifycreatesupportticketbutton();
});
Then('user validates the log support page content', async ({}) => {
 await expect(supportpage.createsupportticketheader).toBeVisible();
 const pageContent = await supportpage.createsupportticketheader.textContent();
  console.log("Log Support Ticket Page Content:", pageContent);
});

When('user clicks the Log Support Ticket button', async ({}) => {
 await supportpage.verifycreatesupportticketbutton();
});

Then('user enters the organization name {string}', async ({}, organizationname) => {
  await supportpage.organisationname.fill(organizationname);
});

When('user enters the subject {string}', async ({}, subject) => {
  await supportpage.subjectname.fill(subject);
});
When('user selects the category {string}', async ({}, category) => {
  await supportpage.categorydropdown.selectOption(category);
});


When('user selects the priority {string}', async ({}, priority) => {
 await supportpage.prioritydropdown.selectOption(priority);
});

Then('user validates the support ticket creation message {string}', async ({}, ticketcreationstatus) => {
  await supportpage.createbutton.click();
  if (ticketcreationstatus === "failure") {
    const validationmessage = await supportpage.organisationname.evaluate((element) => element.validationMessage);
    console.log("Validation Message:", validationmessage);
    expect(validationmessage).toBe("Please fill out this field.");
  }
  else {
    const successmessage = await supportpage.successmessage.textContent();
    console.log("Support Ticket Creation Success Message:", successmessage);
    expect(successmessage).toContain("Support ticket logged successfully");
  }
});
Then('user validates created support ticket reflected in the list', async ({}) => {
  const ticketRows = supportpage.pagevisible;
  const rowCount = await ticketRows.count();
  if (rowCount > 0) {
    await expect(ticketRows.first()).toBeVisible();
  }
  console.log("Support Tickets Available in Table:", rowCount);
  expect(rowCount).toBeGreaterThan(0);
});

Then('user validates Total Support Tickets count with page content', async ({}) => {
  const ticketRows = await supportpage.pagevisible;
  const rowCount = await ticketRows.count();
  if (rowCount > 0) {
    await expect(ticketRows.first()).toBeVisible();
  }
  await expect(supportpage.totalSupportTickets).toBeVisible();
  const summaryCount = Number((await supportpage.totalSupportTickets.textContent())?.trim());
  console.log("Total Support Tickets Count:", rowCount);
  expect(summaryCount).toBe(rowCount);
});


Then('user validates Open Escalations count with page content', async ({}) => {  // Step: Then user validates Open Escalations count with page content
  const rowCount = await supportpage.pagevisible.count();
  await expect(supportpage.openEscalations).toBeVisible();
  const summaryCount = Number((await supportpage.openEscalations.textContent())?.trim());
  console.log("Open Escalations Count:", rowCount);
  expect(summaryCount).toBe(rowCount);
});

Then('user validates Resolved Cases count with page content', async ({}) => {
  await expect(supportpage.resolvedCases).toBeVisible();
  const resolvedCount = Number((await supportpage.resolvedCases.textContent())?.trim());
  console.log("Resolved Cases Count:", resolvedCount);
  expect(resolvedCount).toBeGreaterThanOrEqual(0);
});


When('user search the support in search box {string}', async ({}, searchbox) => {
  await supportpage.searchTickets.fill(searchbox);
});

Then('user validates the searched support  details {string} in the table {string}', async ({}, searchText, status) => {
  await expect(supportpage.searchTickets).toHaveValue(searchText);

  if (status === "failure") {
    await expect(supportpage.searchTickets).toHaveValue("");
    return;
  }

  await expect(supportpage.pagevisible.filter({ hasText: searchText }).first()).toBeVisible();
});
//

