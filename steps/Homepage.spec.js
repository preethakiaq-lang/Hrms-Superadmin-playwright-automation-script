import { createBdd } from "playwright-bdd";
import { LoginPage } from "../pages/LoginPage";
import { expect } from "allure-playwright";
import { Homepage } from "../pages/Homepage"


const { Given, When, Then, Before } = createBdd();
/** @type {LoginPage} */
let loginPage;
/** @type {Homepage} */
let homepage;

Before(async ({ page }) => {
  loginPage = new LoginPage(page);
  homepage = new Homepage(page);
});

 When('user login superadmin page successfully', async ({page}) => {
    await loginPage.navigateToLoginPage()
   await loginPage.dologin('superadmin@hrms.com','SuperAdmin@123!')
});

Given('user validates the dashboard page content', async ({}) => {
  await expect(homepage.dashboardcards).toBeVisible();
  await expect(homepage.dashboardcards).toHaveCount(1);
  const cardTexts = await homepage.dashboardcards.allTextContents();
  console.log(cardTexts.join('\n'));
});

  

When('user should see Tenant Growth and onboarding Trend', async ({}) => {
  await expect(homepage.tenantgrowthsection).toBeVisible();
  await expect(homepage.onboardingtrendsection).toBeVisible();
  await expect(homepage.tenantgrowthsection).toHaveText(/Tenant Growth/);
  await expect(homepage.onboardingtrendsection).toHaveText(/Microservices & Infrastructure TelemetryHEALTHY Postgres/);
  console.log(await homepage.tenantgrowthsection.textContent());
  console.log(await homepage.onboardingtrendsection.textContent());
});

Then('user should see micosevices and  infrastucture Telemetry', async ({}) => {
 await expect(homepage.infrastucturetelemetrysection).toBeVisible();
 const text = await homepage.infrastucturetelemetrysection.textContent();
  console.log(text); 
});

  



