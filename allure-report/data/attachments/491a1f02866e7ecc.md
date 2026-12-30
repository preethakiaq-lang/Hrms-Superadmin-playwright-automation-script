# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Homepage.feature.spec.js >> HRMS super Admin panel Homepage >> Verify Dashboard details and functions
- Location: .features-gen\features\Homepage.feature.spec.js:10:7

# Error details

```
Error: Multiple definitions matched scenario step.
Step: Given user login superadmin page successfully # features\Homepage.feature:4
  - When 'user login superadmin page successfully' # steps\step.spec.js:57
  - When 'user login superadmin page successfully' # steps\step.spec.js:57
  - When 'user login superadmin page successfully' # steps\step.spec.js:57
```

# Test source

```ts
  1  | // Generated from: features\Homepage.feature
  2  | import { test } from "playwright-bdd";
  3  | 
  4  | test.describe('HRMS super Admin panel Homepage', () => {
  5  | 
  6  |   test.beforeEach('Background', async ({ Given, page }, testInfo) => { if (testInfo.error) return;
> 7  |     await Given('user login superadmin page successfully', null, { page }); 
     |           ^ Error: Multiple definitions matched scenario step.
  8  |   });
  9  |   
  10 |   test('Verify Dashboard details and functions', async ({ Given, When, Then }) => { 
  11 |     await Given('user validates the dashboard page content'); 
  12 |     await When('user should see Tenant Growth and onboarding Trend'); 
  13 |     await Then('user should see micosevices and  infrastucture Telemetry'); 
  14 |   });
  15 | 
  16 | });
  17 | 
  18 | // == technical section ==
  19 | 
  20 | test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('before', { page }));
  21 | 
  22 | test.use({
  23 |   $test: [({}, use) => use(test), { scope: 'test', box: true }],
  24 |   $uri: [({}, use) => use('features\\Homepage.feature'), { scope: 'test', box: true }],
  25 |   $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
  26 | });
  27 | 
  28 | const bddFileData = [ // bdd-data-start
  29 |   {"pwTestLine":10,"pickleLine":6,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given user validates the dashboard page content","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When user should see Tenant Growth and onboarding Trend","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user should see micosevices and  infrastucture Telemetry","stepMatchArguments":[]}]},
  30 | ]; // bdd-data-end
```