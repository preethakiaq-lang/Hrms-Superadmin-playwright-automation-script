// Generated from: features\Homepage.feature
import { test } from "playwright-bdd";

test.describe('HRMS super Admin panel Homepage', () => {

  test.beforeEach('Background', async ({ Given, page }, testInfo) => { if (testInfo.error) return;
    await Given('user login superadmin page successfully', null, { page }); 
  });
  
  test('Verify Dashboard details and functions', async ({ Given, When, Then }) => { 
    await Given('user validates the dashboard page content'); 
    await When('user should see Tenant Growth and onboarding Trend'); 
    await Then('user should see micosevices and  infrastucture Telemetry'); 
  });

});

// == technical section ==

test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('before', { page }));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\Homepage.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":6,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given user validates the dashboard page content","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When user should see Tenant Growth and onboarding Trend","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user should see micosevices and  infrastucture Telemetry","stepMatchArguments":[]}]},
]; // bdd-data-end