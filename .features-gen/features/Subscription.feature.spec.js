// Generated from: features\Subscription.feature
import { test } from "playwright-bdd";

test.describe('HRMS super Admin panel subscription management', () => {

  test.beforeEach('Background', async ({ Given, When, page }, testInfo) => { if (testInfo.error) return;
    await Given('user login superadmin page successfully', null, { page }); 
    await When('user navigates to subscription page'); 
  });
  
  test.describe('verify subscription page content', () => {

    test('Example #1', async ({ When, Then }) => { 
      await Then('user validates the subscription page content'); 
      await When('user clicks the refresh button and validates the subscription page content'); 
      await When('use clicks New subscription button and validates the subscription creation page content'); 
      await When('user enters the subscription plancode ""'); 
      await When('user enters the Displayname ""'); 
      await When('user enters the monthly price ""'); 
      await When('user enters the currency ""'); 
      await When('user enters the Descriptionname ""'); 
      await Then('user validates the subscription created with status "failure"'); 
    });

    test('Example #2', async ({ When, Then }) => { 
      await Then('user validates the subscription page content'); 
      await When('user clicks the refresh button and validates the subscription page content'); 
      await When('use clicks New subscription button and validates the subscription creation page content'); 
      await When('user enters the subscription plancode "Plan008"'); 
      await When('user enters the Displayname "Test Plan"'); 
      await When('user enters the monthly price "100"'); 
      await When('user enters the currency "USD"'); 
      await When('user enters the Descriptionname "This is a test plan description"'); 
      await Then('user validates the subscription created with status "success"'); 
    });

  });

  test.describe('verify subscription page content edit option', () => {

    test('Example #1', async ({ Given, When, Then }) => { 
      await Given('user clicks edit button and validates the subscription edit page content'); 
      await When('user enters the Descriptionname "This is an updated test plan description"'); 
      await Then('user validates the subscription updated with status "<status>"'); 
    });

  });

  test('Verify subscription page content delete option', async ({ When, Then }) => { 
    await When('user clicks delete button and validates the subscription delete confirmation message'); 
    await When('user cancel the  delete message subscription plan'); 
    await When('user clicks on the confirm delete button and validates the subscription deleted confirmation message'); 
    await Then('user validates the subscription deleted with status "success"'); 
  });

  test('Verify Billing and MRR Overview', async ({ When, Then }) => { 
    await When('user clicks the Billing & MRR Overview tab'); 
    await Then('user validates the revenue telemetry section'); 
  });

  test.describe('Verify Transactions and Invoices search and filters', () => {

    test('Example #1', async ({ When, Then }) => { 
      await When('user clicks the Transactions & Invoices tab'); 
      await Then('user validates the transaction history section'); 
      await Then('user validates the empty transaction message'); 
      await When('user searches the transaction  ""'); 
      await When('user selects every status filter option "All Statuses"'); 
      await When('user selects every gateway filter option "All Statuses"'); 
      await When('user validates the transaction history with status "failure"'); 
      await When('user clicks the refresh button'); 
    });

    test('Example #2', async ({ When, Then }) => { 
      await When('user clicks the Transactions & Invoices tab'); 
      await Then('user validates the transaction history section'); 
      await Then('user validates the empty transaction message'); 
      await When('user searches the transaction  "INV0001"'); 
      await When('user selects every status filter option "Pending"'); 
      await When('user selects every gateway filter option "All Statuses"'); 
      await When('user validates the transaction history with status "Success"'); 
      await When('user clicks the refresh button'); 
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
  {"pwTestLine":13,"pickleLine":21,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to subscription page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then user validates the subscription page content","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When user clicks the refresh button and validates the subscription page content","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"When use clicks New subscription button and validates the subscription creation page content","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When user enters the subscription plancode \"\"","stepMatchArguments":[{"group":{"start":38,"value":"\"\"","children":[{"start":39,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":18,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When user enters the Displayname \"\"","stepMatchArguments":[{"group":{"start":28,"value":"\"\"","children":[{"start":29,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":19,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When user enters the monthly price \"\"","stepMatchArguments":[{"group":{"start":30,"value":"\"\"","children":[{"start":31,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":20,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"When user enters the currency \"\"","stepMatchArguments":[{"group":{"start":25,"value":"\"\"","children":[{"start":26,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":21,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"When user enters the Descriptionname \"\"","stepMatchArguments":[{"group":{"start":32,"value":"\"\"","children":[{"start":33,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":22,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"Then user validates the subscription created with status \"failure\"","stepMatchArguments":[{"group":{"start":52,"value":"\"failure\"","children":[{"start":53,"value":"failure","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":25,"pickleLine":22,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to subscription page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then user validates the subscription page content","stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When user clicks the refresh button and validates the subscription page content","stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"When use clicks New subscription button and validates the subscription creation page content","stepMatchArguments":[]},{"pwStepLine":29,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When user enters the subscription plancode \"Plan008\"","stepMatchArguments":[{"group":{"start":38,"value":"\"Plan008\"","children":[{"start":39,"value":"Plan008","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":30,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When user enters the Displayname \"Test Plan\"","stepMatchArguments":[{"group":{"start":28,"value":"\"Test Plan\"","children":[{"start":29,"value":"Test Plan","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":31,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When user enters the monthly price \"100\"","stepMatchArguments":[{"group":{"start":30,"value":"\"100\"","children":[{"start":31,"value":"100","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":32,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"When user enters the currency \"USD\"","stepMatchArguments":[{"group":{"start":25,"value":"\"USD\"","children":[{"start":26,"value":"USD","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":33,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"When user enters the Descriptionname \"This is a test plan description\"","stepMatchArguments":[{"group":{"start":32,"value":"\"This is a test plan description\"","children":[{"start":33,"value":"This is a test plan description","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":34,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"Then user validates the subscription created with status \"success\"","stepMatchArguments":[{"group":{"start":52,"value":"\"success\"","children":[{"start":53,"value":"success","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":41,"pickleLine":31,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to subscription page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":42,"gherkinStepLine":25,"keywordType":"Context","textWithKeyword":"Given user clicks edit button and validates the subscription edit page content","stepMatchArguments":[]},{"pwStepLine":43,"gherkinStepLine":26,"keywordType":"Action","textWithKeyword":"When user enters the Descriptionname \"This is an updated test plan description\"","stepMatchArguments":[{"group":{"start":32,"value":"\"This is an updated test plan description\"","children":[{"start":33,"value":"This is an updated test plan description","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":44,"gherkinStepLine":27,"keywordType":"Outcome","textWithKeyword":"Then user validates the subscription updated with status \"<status>\"","stepMatchArguments":[{"group":{"start":52,"value":"\"<status>\"","children":[{"start":53,"value":"<status>","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":49,"pickleLine":33,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to subscription page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":50,"gherkinStepLine":34,"keywordType":"Action","textWithKeyword":"When user clicks delete button and validates the subscription delete confirmation message","stepMatchArguments":[]},{"pwStepLine":51,"gherkinStepLine":35,"keywordType":"Action","textWithKeyword":"When user cancel the  delete message subscription plan","stepMatchArguments":[]},{"pwStepLine":52,"gherkinStepLine":36,"keywordType":"Action","textWithKeyword":"When user clicks on the confirm delete button and validates the subscription deleted confirmation message","stepMatchArguments":[]},{"pwStepLine":53,"gherkinStepLine":37,"keywordType":"Outcome","textWithKeyword":"Then user validates the subscription deleted with status \"success\"","stepMatchArguments":[{"group":{"start":52,"value":"\"success\"","children":[{"start":53,"value":"success","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":56,"pickleLine":40,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to subscription page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":57,"gherkinStepLine":41,"keywordType":"Action","textWithKeyword":"When user clicks the Billing & MRR Overview tab","stepMatchArguments":[]},{"pwStepLine":58,"gherkinStepLine":42,"keywordType":"Outcome","textWithKeyword":"Then user validates the revenue telemetry section","stepMatchArguments":[]}]},
  {"pwTestLine":63,"pickleLine":58,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to subscription page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":64,"gherkinStepLine":47,"keywordType":"Action","textWithKeyword":"When user clicks the Transactions & Invoices tab","stepMatchArguments":[]},{"pwStepLine":65,"gherkinStepLine":48,"keywordType":"Outcome","textWithKeyword":"Then user validates the transaction history section","stepMatchArguments":[]},{"pwStepLine":66,"gherkinStepLine":49,"keywordType":"Outcome","textWithKeyword":"Then user validates the empty transaction message","stepMatchArguments":[]},{"pwStepLine":67,"gherkinStepLine":50,"keywordType":"Action","textWithKeyword":"When user searches the transaction  \"\"","stepMatchArguments":[{"group":{"start":31,"value":"\"\"","children":[{"start":32,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":68,"gherkinStepLine":51,"keywordType":"Action","textWithKeyword":"When user selects every status filter option \"All Statuses\"","stepMatchArguments":[{"group":{"start":40,"value":"\"All Statuses\"","children":[{"start":41,"value":"All Statuses","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":69,"gherkinStepLine":52,"keywordType":"Action","textWithKeyword":"When user selects every gateway filter option \"All Statuses\"","stepMatchArguments":[{"group":{"start":41,"value":"\"All Statuses\"","children":[{"start":42,"value":"All Statuses","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":70,"gherkinStepLine":53,"keywordType":"Action","textWithKeyword":"When user validates the transaction history with status \"failure\"","stepMatchArguments":[{"group":{"start":51,"value":"\"failure\"","children":[{"start":52,"value":"failure","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":71,"gherkinStepLine":54,"keywordType":"Action","textWithKeyword":"When user clicks the refresh button","stepMatchArguments":[]}]},
  {"pwTestLine":74,"pickleLine":59,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to subscription page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":75,"gherkinStepLine":47,"keywordType":"Action","textWithKeyword":"When user clicks the Transactions & Invoices tab","stepMatchArguments":[]},{"pwStepLine":76,"gherkinStepLine":48,"keywordType":"Outcome","textWithKeyword":"Then user validates the transaction history section","stepMatchArguments":[]},{"pwStepLine":77,"gherkinStepLine":49,"keywordType":"Outcome","textWithKeyword":"Then user validates the empty transaction message","stepMatchArguments":[]},{"pwStepLine":78,"gherkinStepLine":50,"keywordType":"Action","textWithKeyword":"When user searches the transaction  \"INV0001\"","stepMatchArguments":[{"group":{"start":31,"value":"\"INV0001\"","children":[{"start":32,"value":"INV0001","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":79,"gherkinStepLine":51,"keywordType":"Action","textWithKeyword":"When user selects every status filter option \"Pending\"","stepMatchArguments":[{"group":{"start":40,"value":"\"Pending\"","children":[{"start":41,"value":"Pending","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":80,"gherkinStepLine":52,"keywordType":"Action","textWithKeyword":"When user selects every gateway filter option \"All Statuses\"","stepMatchArguments":[{"group":{"start":41,"value":"\"All Statuses\"","children":[{"start":42,"value":"All Statuses","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":81,"gherkinStepLine":53,"keywordType":"Action","textWithKeyword":"When user validates the transaction history with status \"Success\"","stepMatchArguments":[{"group":{"start":51,"value":"\"Success\"","children":[{"start":52,"value":"Success","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":82,"gherkinStepLine":54,"keywordType":"Action","textWithKeyword":"When user clicks the refresh button","stepMatchArguments":[]}]},
]; // bdd-data-end