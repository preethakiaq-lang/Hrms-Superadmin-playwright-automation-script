// Generated from: features\Analyticsandreports.feature
import { test } from "playwright-bdd";

test.describe('HRMS super Admin panel Notification module', () => {

  test.beforeEach('Background', async ({ Given, When, page }, testInfo) => { if (testInfo.error) return;
    await Given('user login superadmin page successfully', null, { page }); 
    await When('user navigates to Analytics and Reports page'); 
  });
  
  test('Verify Platform Analytics page heading', async ({ When, Then, page }) => { 
    await Then('user should see Platform Analytics and Operational Reports heading', null, { page }); 
    await When('user verifies the summary cards  of analytics and reports page content'); 
  });

  test('Verify Total Organizations card count with page content', async ({ Then }) => { 
    await Then('user verifies Total Organizations count with page content'); 
    await Then('user validates the Totalorganisation count to equalwith telemetrylog organisationcount'); 
  });

  test('Verify Allocated Licenses card count with page content', async ({ Then }) => { 
    await Then('user verifies Allocated Licenses count with page content'); 
    await Then('user validates the allocatedlicense value with telemetrylog licensecountvaluetotal'); 
  });

  test('Verify Monthly Revenue card with page content', async ({ Then }) => { 
    await Then('user verifies Monthly Revenue with page content'); 
  });

  test('Verify Microservices Health count with page content', async ({ Then }) => { 
    await Then('user verifies Microservices Health count with page content'); 
  });

  test('verify subsciption plan breakdown report', async ({ Then }) => { 
    await Then('user validates professional count in subscription plan to be equal with telemetrylog professional'); 
    await Then('user validates Business count in subscription plan to be qual with telemetrylog business'); 
  });

  test('Verify Refresh Reports button', async ({ When, Then }) => { 
    await When('user clicks the Refresh Reports button'); 
    await Then('user verifies updated reports with page content'); 
  });

});

// == technical section ==

test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('before', { page }));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\Analyticsandreports.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":11,"pickleLine":8,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to Analytics and Reports page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user should see Platform Analytics and Operational Reports heading","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"When user verifies the summary cards  of analytics and reports page content","stepMatchArguments":[]}]},
  {"pwTestLine":16,"pickleLine":13,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to Analytics and Reports page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then user verifies Total Organizations count with page content","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Then user validates the Totalorganisation count to equalwith telemetrylog organisationcount","stepMatchArguments":[]}]},
  {"pwTestLine":21,"pickleLine":17,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to Analytics and Reports page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"Then user verifies Allocated Licenses count with page content","stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":19,"keywordType":"Outcome","textWithKeyword":"Then user validates the allocatedlicense value with telemetrylog licensecountvaluetotal","stepMatchArguments":[]}]},
  {"pwTestLine":26,"pickleLine":21,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to Analytics and Reports page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Then user verifies Monthly Revenue with page content","stepMatchArguments":[]}]},
  {"pwTestLine":30,"pickleLine":24,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to Analytics and Reports page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":25,"keywordType":"Outcome","textWithKeyword":"Then user verifies Microservices Health count with page content","stepMatchArguments":[]}]},
  {"pwTestLine":34,"pickleLine":27,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to Analytics and Reports page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":35,"gherkinStepLine":28,"keywordType":"Outcome","textWithKeyword":"Then user validates professional count in subscription plan to be equal with telemetrylog professional","stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":29,"keywordType":"Outcome","textWithKeyword":"Then user validates Business count in subscription plan to be qual with telemetrylog business","stepMatchArguments":[]}]},
  {"pwTestLine":39,"pickleLine":31,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to Analytics and Reports page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":40,"gherkinStepLine":32,"keywordType":"Action","textWithKeyword":"When user clicks the Refresh Reports button","stepMatchArguments":[]},{"pwStepLine":41,"gherkinStepLine":33,"keywordType":"Outcome","textWithKeyword":"Then user verifies updated reports with page content","stepMatchArguments":[]}]},
]; // bdd-data-end