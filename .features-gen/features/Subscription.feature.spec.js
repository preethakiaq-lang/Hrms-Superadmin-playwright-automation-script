// Generated from: features\Subscription.feature
import { test } from "playwright-bdd";

test.describe('HRMS super Admin panel userandroles management', () => {

  test.beforeEach('Background', async ({ Given, page }, testInfo) => { if (testInfo.error) return;
    await Given('user login superadmin page successfully', null, { page }); 
  });
  
  test.describe('verify subscription page content', () => {

    test('Example #1', async ({ When, Then }) => { 
      await When('user navigates to subscription page'); 
      await Then('user validates the subscription page content'); 
      await When('user clicks the refresh button and validates the subscription page content'); 
      await When('use clicks New subscription button and validates the subscription creation page content'); 
      await When('user enters the subscription plancode ""'); 
      await When('user enters the Displayname ""'); 
      await When('user enters the monthly price ""'); 
      await When('user enters the currency ""'); 
      await When('user enters the Descriptionname ""'); 
      await When('user enters the subscription status ""'); 
      await Then('user validates the subscription created with status "failure"'); 
    });

    test('Example #2', async ({ When, Then }) => { 
      await When('user navigates to subscription page'); 
      await Then('user validates the subscription page content'); 
      await When('user clicks the refresh button and validates the subscription page content'); 
      await When('use clicks New subscription button and validates the subscription creation page content'); 
      await When('user enters the subscription plancode "Plan001"'); 
      await When('user enters the Displayname "Test Plan"'); 
      await When('user enters the monthly price "100"'); 
      await When('user enters the currency "USD"'); 
      await When('user enters the Descriptionname "This is a test plan description"'); 
      await When('user enters the subscription status "Active"'); 
      await Then('user validates the subscription created with status "success"'); 
    });

  });

});

// == technical section ==

test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('before', { page }));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\Subscription.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":12,"pickleLine":22,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"When user navigates to subscription page","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then user validates the subscription page content","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When user clicks the refresh button and validates the subscription page content","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"When use clicks New subscription button and validates the subscription creation page content","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When user enters the subscription plancode \"\"","stepMatchArguments":[{"group":{"start":38,"value":"\"\"","children":[{"start":39,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":18,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When user enters the Displayname \"\"","stepMatchArguments":[{"group":{"start":28,"value":"\"\"","children":[{"start":29,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":19,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When user enters the monthly price \"\"","stepMatchArguments":[{"group":{"start":30,"value":"\"\"","children":[{"start":31,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":20,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"When user enters the currency \"\"","stepMatchArguments":[{"group":{"start":25,"value":"\"\"","children":[{"start":26,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":21,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"When user enters the Descriptionname \"\"","stepMatchArguments":[{"group":{"start":32,"value":"\"\"","children":[{"start":33,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":22,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"When user enters the subscription status \"\"","stepMatchArguments":[{"group":{"start":36,"value":"\"\"","children":[{"start":37,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":23,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"Then user validates the subscription created with status \"failure\"","stepMatchArguments":[{"group":{"start":52,"value":"\"failure\"","children":[{"start":53,"value":"failure","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":26,"pickleLine":23,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"When user navigates to subscription page","stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then user validates the subscription page content","stepMatchArguments":[]},{"pwStepLine":29,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When user clicks the refresh button and validates the subscription page content","stepMatchArguments":[]},{"pwStepLine":30,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"When use clicks New subscription button and validates the subscription creation page content","stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When user enters the subscription plancode \"Plan001\"","stepMatchArguments":[{"group":{"start":38,"value":"\"Plan001\"","children":[{"start":39,"value":"Plan001","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":32,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When user enters the Displayname \"Test Plan\"","stepMatchArguments":[{"group":{"start":28,"value":"\"Test Plan\"","children":[{"start":29,"value":"Test Plan","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":33,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When user enters the monthly price \"100\"","stepMatchArguments":[{"group":{"start":30,"value":"\"100\"","children":[{"start":31,"value":"100","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":34,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"When user enters the currency \"USD\"","stepMatchArguments":[{"group":{"start":25,"value":"\"USD\"","children":[{"start":26,"value":"USD","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":35,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"When user enters the Descriptionname \"This is a test plan description\"","stepMatchArguments":[{"group":{"start":32,"value":"\"This is a test plan description\"","children":[{"start":33,"value":"This is a test plan description","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":36,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"When user enters the subscription status \"Active\"","stepMatchArguments":[{"group":{"start":36,"value":"\"Active\"","children":[{"start":37,"value":"Active","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":37,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"Then user validates the subscription created with status \"success\"","stepMatchArguments":[{"group":{"start":52,"value":"\"success\"","children":[{"start":53,"value":"success","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end