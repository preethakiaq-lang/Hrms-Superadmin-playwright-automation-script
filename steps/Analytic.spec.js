import { createBdd } from "playwright-bdd";
import { expect } from "allure-playwright";
import { Analyticspage } from "../pages/Analyticpage.js";
const { Given, When, Then, Before } = createBdd();

/** @type {Analyticspage} */
let analyticspage;

Before(async ({ page }) => {
  analyticspage = new Analyticspage(page);
});

When('user navigates to Analytics and Reports page', async ({}) => {
  await analyticspage.verifyanalyticspage();
  
});

Then('user should see Platform Analytics and Operational Reports heading', async ({page}) => {
  expect(analyticspage.page).toHaveURL(/analytics_reports/)
 await expect(analyticspage.analyticspageheader).toBeVisible();
 const pageContent = await analyticspage.analyticspageheader.textContent();
  console.log("Analytics and Reports Page Heading:", pageContent);
});

When('user verifies the summary cards  of analytics and reports page content', async ({}) => {
 await expect(analyticspage.analyticspagecontent).toBeVisible();
 const pageContent = await analyticspage.analyticspagecontent.textContent();
  console.log("Analytics and Reports Page Content:", pageContent);
});

Then('user verifies Total Organizations count with page content', async ({}) => {
 await expect(analyticspage.totalorganizations).toBeVisible();
 const pageContent = await analyticspage.totalorganizations.textContent();
  console.log("Total Organizations Count:", pageContent);
});

Then('user verifies Allocated Licenses count with page content', async ({}) => {  
 await expect(analyticspage.totalallocatedlicenses).toBeVisible();
 const pageContent = await analyticspage.totalallocatedlicenses.textContent();
  console.log("Allocated Licenses Count:", pageContent);
});

Then('user verifies Monthly Revenue with page content', async ({}) => {
  await expect(analyticspage.monthlyrevenue).toBeVisible();
  const pageContent = await analyticspage.monthlyrevenue.textContent();
  console.log("Monthly Revenue:", pageContent);
});

Then('user verifies Microservices Health count with page content', async ({}) => {
  await expect(analyticspage.microserviceshealth).toBeVisible();
  const pageContent = await analyticspage.microserviceshealth.textContent();
  console.log("Microservices Health Count:", pageContent);
});

Then('user should see Subscription Plan Breakdown Report section', async ({}) => {
  await expect(analyticspage.tenanttelemetry).toBeVisible();
  const pageContent = await analyticspage.tenanttelemetry.textContent();
  console.log("Subscription Plan Breakdown Report Section:", pageContent);
});

Then('user should see Tenant Provisioning and Telemetry Log section', async ({}) => {
 await expect(analyticspage.telemetrycontent).toBeVisible();
 const pageContent = await analyticspage.telemetrycontent.textContent();
  console.log("Tenant Provisioning and Telemetry Log Section:", pageContent);
});

When('user clicks the Refresh Reports button', async ({}) => {
  await analyticspage.refreshbuttonclick();
});

Then('user verifies updated reports with page content', async ({}) => {
  
  await expect(analyticspage.analyticspagecontent).toBeVisible();
  const pageContent = await analyticspage.analyticspagecontent.textContent();
  console.log("Updated Analytics and Reports Page Content:", pageContent);
});

Then('user validates the Totalorganisation count to equalwith telemetrylog organisationcount', async ({}) => {
  const summaryText = await analyticspage.totalorganizations.textContent();
  const summaryCount = Number(summaryText?.trim());
  const telemetryCount = await analyticspage.telemetrytable.locator("tbody tr").count();

  if (await analyticspage.notenantmessage.isVisible()) {
    expect(telemetryCount).toBe(0);
    return;
  }
  expect(summaryCount).toBe(telemetryCount);
});

Then('user validates the allocatedlicense value with telemetrylog licensecountvaluetotal', async ({}) => {
  const summaryText = await analyticspage.totalallocatedlicenses.textContent();
  const summaryLicenses = Number(summaryText.replace(/[^0-9]/g, ""));
  const values = await analyticspage.telemetrytable.allTextContents();
  const telemetryLicenses = values.reduce((total, value) => total + Number(value.trim()), 0);

  if (await analyticspage.notenantmessage.isVisible()) {
    expect(telemetryLicenses).toBe(0);
    return;
  }
  expect(summaryLicenses).toBe(telemetryLicenses);
});

Then('user validates professional count in subscription plan to be equal with telemetrylog professional', async ({}) => {
  if (await analyticspage.notenantmessage.isVisible()) {
    await expect(analyticspage.notenantmessage).toBeVisible();
    return;
  }
  const breakdownText = await analyticspage.getSubscriptionPlanBreakdownText();
  const planCount = Number(breakdownText.match(/Professional[\s\S]*?Subscribed Tenants[\s\S]*?(\d+)/)?.[1]);
  const planValues = await analyticspage.telemetrytable2.allTextContents();
  const professionalRows = planValues.filter((value) => value.trim() === "Professional").length;

  expect(planCount).toBe(professionalRows);
});

Then('user validates Business count in subscription plan to be qual with telemetrylog business', async ({}) => {
  if (await analyticspage.notenantmessage.isVisible()) {
    await expect(analyticspage.notenantmessage).toBeVisible();
    return;
  }
  const breakdownText = await analyticspage.getSubscriptionPlanBreakdownText();
  const planCount = Number(breakdownText.match(/Business[\s\S]*?Subscribed Tenants[\s\S]*?(\d+)/)?.[1]);
  const planValues = await analyticspage.telemetrytable2.allTextContents();
  const businessRows = planValues.filter((value) => value.trim() === "Business").length;

  expect(planCount).toBe(businessRows);
});