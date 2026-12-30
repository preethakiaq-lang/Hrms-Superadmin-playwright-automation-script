# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Features.feature.spec.js >> Demo App >> User can open the demo app
- Location: .features-gen\features\Features.feature.spec.js:6:7

# Error details

```
Error: Missing step: Given User is on login page
```

# Test source

```ts
  1  | // Generated from: features\Features.feature
  2  | import { test } from "playwright-bdd";
  3  | 
  4  | test.describe('Demo App', () => {
  5  | 
  6  |   test('User can open the demo app', async ({ Given, When, Then, page }) => { 
> 7  |     await Given('User is on login page', null, { page }); 
     |           ^ Error: Missing step: Given User is on login page
  8  |     await When('User enters valid user name and password', null, { page }); 
  9  |     await Then('User click on login button', null, { page }); 
  10 |   });
  11 | 
  12 | });
  13 | 
  14 | // == technical section ==
  15 | 
  16 | test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('before', { page }));
  17 | 
  18 | test.use({
  19 |   $test: [({}, use) => use(test), { scope: 'test', box: true }],
  20 |   $uri: [({}, use) => use('features\\Features.feature'), { scope: 'test', box: true }],
  21 |   $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
  22 | });
  23 | 
  24 | const bddFileData = [ // bdd-data-start
  25 |   {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given User is on login page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When User enters valid user name and password","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Outcome","textWithKeyword":"Then User click on login button","stepMatchArguments":[]}]},
  26 | ]; // bdd-data-end
```