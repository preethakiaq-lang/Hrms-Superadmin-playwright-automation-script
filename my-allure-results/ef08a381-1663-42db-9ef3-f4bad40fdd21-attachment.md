# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Subscription.feature.spec.js >> HRMS super Admin panel subscription management >> Verify subscription page content delete option
- Location: .features-gen\features\Subscription.feature.spec.js:49:7

# Error details

```
TypeError: Cannot read properties of null (reading 'matchKeywords')
```

# Test source

```ts
  1   | // Generated from: features\Subscription.feature
  2   | import { test } from "playwright-bdd";
  3   | 
  4   | test.describe('HRMS super Admin panel subscription management', () => {
  5   | 
  6   |   test.beforeEach('Background', async ({ Given, When, page }, testInfo) => { if (testInfo.error) return;
> 7   |     await Given('user login superadmin page successfully', null, { page }); 
      |           ^ TypeError: Cannot read properties of null (reading 'matchKeywords')
  8   |     await When('user navigates to subscription page'); 
  9   |   });
  10  |   
  11  |   test.describe('verify subscription page content', () => {
  12  | 
  13  |     test('Example #1', async ({ When, Then }) => { 
  14  |       await Then('user validates the subscription page content'); 
  15  |       await When('user clicks the refresh button and validates the subscription page content'); 
  16  |       await When('use clicks New subscription button and validates the subscription creation page content'); 
  17  |       await When('user enters the subscription plancode ""'); 
  18  |       await When('user enters the Displayname ""'); 
  19  |       await When('user enters the monthly price ""'); 
  20  |       await When('user enters the currency ""'); 
  21  |       await When('user enters the Descriptionname ""'); 
  22  |       await Then('user validates the subscription created with status "failure"'); 
  23  |     });
  24  | 
  25  |     test('Example #2', async ({ When, Then }) => { 
  26  |       await Then('user validates the subscription page content'); 
  27  |       await When('user clicks the refresh button and validates the subscription page content'); 
  28  |       await When('use clicks New subscription button and validates the subscription creation page content'); 
  29  |       await When('user enters the subscription plancode "Plan002"'); 
  30  |       await When('user enters the Displayname "Test Plan"'); 
  31  |       await When('user enters the monthly price "100"'); 
  32  |       await When('user enters the currency "USD"'); 
  33  |       await When('user enters the Descriptionname "This is a test plan description"'); 
  34  |       await Then('user validates the subscription created with status "success"'); 
  35  |     });
  36  | 
  37  |   });
  38  | 
  39  |   test.describe('verify subscription page content edit option', () => {
  40  | 
  41  |     test('Example #1', async ({ Given, When, Then }) => { 
  42  |       await Given('user clicks edit button and validates the subscription edit page content'); 
  43  |       await When('user enters the Descriptionname "This is an updated test plan description"'); 
  44  |       await Then('user validates the subscription updated with editstatus "<status>"'); 
  45  |     });
  46  | 
  47  |   });
  48  | 
  49  |   test('Verify subscription page content delete option', async ({ When, Then }) => { 
  50  |     await When('user clicks delete button and validates the subscription delete confirmation message'); 
  51  |     await When('user cancel the  delete message subscription plan'); 
  52  |     await When('user clicks on the confirm delete button and validates the subscription deleted confirmation message'); 
  53  |     await Then('user validates the subscription deleted with status "success"'); 
  54  |   });
  55  | 
  56  |   test('Verify Billing and MRR Overview', async ({ When, Then }) => { 
  57  |     await When('user clicks the Billing & MRR Overview tab'); 
  58  |     await Then('user validates the revenue telemetry section'); 
  59  |     await Then('user validates the billing card Monthly Recurring Revenue (MRR)'); 
  60  |     await Then('user validates the billing card Annualized Run-Rate (ARR)'); 
  61  |     await Then('user validates the billing card Active Paying Organizations'); 
  62  |     await Then('user validates the billing card Payment Success Rate'); 
  63  |     await Then('user validates the billing card Total Lifetime Revenue'); 
  64  |     await Then('user validates the billing card Total Transactions'); 
  65  |     await Then('user validates the billing card Refunded Transactions'); 
  66  |     await Then('user validates ARR is 12 times MRR'); 
  67  |     await Then('user validates the payment success rate is between 0 and 100'); 
  68  |   });
  69  | 
  70  |   test.describe('Verify Transactions and Invoices search and filters', () => {
  71  | 
  72  |     test('Example #1', async ({ When, Then }) => { 
  73  |       await When('user clicks the Transactions & Invoices tab'); 
  74  |       await Then('user validates the transaction history section'); 
  75  |       await Then('user validates the empty transaction message'); 
  76  |       await When('user searches the transaction INV-0001  "INV-0001"'); 
  77  |       await When('user selects every status filter option "All"'); 
  78  |       await When('user selects every gateway filter option "All"'); 
  79  |       await When('user clicks the refresh button'); 
  80  |     });
  81  | 
  82  |   });
  83  | 
  84  | });
  85  | 
  86  | // == technical section ==
  87  | 
  88  | test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('before', { page }));
  89  | 
  90  | test.use({
  91  |   $test: [({}, use) => use(test), { scope: 'test', box: true }],
  92  |   $uri: [({}, use) => use('features\\Subscription.feature'), { scope: 'test', box: true }],
  93  |   $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
  94  | });
  95  | 
  96  | const bddFileData = [ // bdd-data-start
  97  |   {"pwTestLine":13,"pickleLine":22,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to subscription page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user validates the subscription page content","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"When user clicks the refresh button and validates the subscription page content","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When use clicks New subscription button and validates the subscription creation page content","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When user enters the subscription plancode \"\"","stepMatchArguments":[{"group":{"start":38,"value":"\"\"","children":[{"start":39,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":18,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When user enters the Displayname \"\"","stepMatchArguments":[{"group":{"start":28,"value":"\"\"","children":[{"start":29,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":19,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"When user enters the monthly price \"\"","stepMatchArguments":[{"group":{"start":30,"value":"\"\"","children":[{"start":31,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":20,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"When user enters the currency \"\"","stepMatchArguments":[{"group":{"start":25,"value":"\"\"","children":[{"start":26,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":21,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"When user enters the Descriptionname \"\"","stepMatchArguments":[{"group":{"start":32,"value":"\"\"","children":[{"start":33,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":22,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"Then user validates the subscription created with status \"failure\"","stepMatchArguments":[{"group":{"start":52,"value":"\"failure\"","children":[{"start":53,"value":"failure","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  98  |   {"pwTestLine":25,"pickleLine":23,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to subscription page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user validates the subscription page content","stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"When user clicks the refresh button and validates the subscription page content","stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When use clicks New subscription button and validates the subscription creation page content","stepMatchArguments":[]},{"pwStepLine":29,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When user enters the subscription plancode \"Plan002\"","stepMatchArguments":[{"group":{"start":38,"value":"\"Plan002\"","children":[{"start":39,"value":"Plan002","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":30,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When user enters the Displayname \"Test Plan\"","stepMatchArguments":[{"group":{"start":28,"value":"\"Test Plan\"","children":[{"start":29,"value":"Test Plan","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":31,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"When user enters the monthly price \"100\"","stepMatchArguments":[{"group":{"start":30,"value":"\"100\"","children":[{"start":31,"value":"100","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":32,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"When user enters the currency \"USD\"","stepMatchArguments":[{"group":{"start":25,"value":"\"USD\"","children":[{"start":26,"value":"USD","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":33,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"When user enters the Descriptionname \"This is a test plan description\"","stepMatchArguments":[{"group":{"start":32,"value":"\"This is a test plan description\"","children":[{"start":33,"value":"This is a test plan description","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":34,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"Then user validates the subscription created with status \"success\"","stepMatchArguments":[{"group":{"start":52,"value":"\"success\"","children":[{"start":53,"value":"success","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  99  |   {"pwTestLine":41,"pickleLine":32,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to subscription page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":42,"gherkinStepLine":26,"keywordType":"Context","textWithKeyword":"Given user clicks edit button and validates the subscription edit page content","stepMatchArguments":[]},{"pwStepLine":43,"gherkinStepLine":27,"keywordType":"Action","textWithKeyword":"When user enters the Descriptionname \"This is an updated test plan description\"","stepMatchArguments":[{"group":{"start":32,"value":"\"This is an updated test plan description\"","children":[{"start":33,"value":"This is an updated test plan description","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":44,"gherkinStepLine":28,"keywordType":"Outcome","textWithKeyword":"Then user validates the subscription updated with editstatus \"<status>\"","stepMatchArguments":[{"group":{"start":56,"value":"\"<status>\"","children":[{"start":57,"value":"<status>","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  100 |   {"pwTestLine":49,"pickleLine":34,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to subscription page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":50,"gherkinStepLine":35,"keywordType":"Action","textWithKeyword":"When user clicks delete button and validates the subscription delete confirmation message","stepMatchArguments":[]},{"pwStepLine":51,"gherkinStepLine":36,"keywordType":"Action","textWithKeyword":"When user cancel the  delete message subscription plan","stepMatchArguments":[]},{"pwStepLine":52,"gherkinStepLine":37,"keywordType":"Action","textWithKeyword":"When user clicks on the confirm delete button and validates the subscription deleted confirmation message","stepMatchArguments":[]},{"pwStepLine":53,"gherkinStepLine":38,"keywordType":"Outcome","textWithKeyword":"Then user validates the subscription deleted with status \"success\"","stepMatchArguments":[{"group":{"start":52,"value":"\"success\"","children":[{"start":53,"value":"success","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  101 |   {"pwTestLine":56,"pickleLine":41,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to subscription page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":57,"gherkinStepLine":42,"keywordType":"Action","textWithKeyword":"When user clicks the Billing & MRR Overview tab","stepMatchArguments":[]},{"pwStepLine":58,"gherkinStepLine":43,"keywordType":"Outcome","textWithKeyword":"Then user validates the revenue telemetry section","stepMatchArguments":[]},{"pwStepLine":59,"gherkinStepLine":44,"keywordType":"Outcome","textWithKeyword":"Then user validates the billing card Monthly Recurring Revenue (MRR)","stepMatchArguments":[]},{"pwStepLine":60,"gherkinStepLine":45,"keywordType":"Outcome","textWithKeyword":"Then user validates the billing card Annualized Run-Rate (ARR)","stepMatchArguments":[]},{"pwStepLine":61,"gherkinStepLine":46,"keywordType":"Outcome","textWithKeyword":"Then user validates the billing card Active Paying Organizations","stepMatchArguments":[]},{"pwStepLine":62,"gherkinStepLine":47,"keywordType":"Outcome","textWithKeyword":"Then user validates the billing card Payment Success Rate","stepMatchArguments":[]},{"pwStepLine":63,"gherkinStepLine":48,"keywordType":"Outcome","textWithKeyword":"Then user validates the billing card Total Lifetime Revenue","stepMatchArguments":[]},{"pwStepLine":64,"gherkinStepLine":49,"keywordType":"Outcome","textWithKeyword":"Then user validates the billing card Total Transactions","stepMatchArguments":[]},{"pwStepLine":65,"gherkinStepLine":50,"keywordType":"Outcome","textWithKeyword":"Then user validates the billing card Refunded Transactions","stepMatchArguments":[]},{"pwStepLine":66,"gherkinStepLine":51,"keywordType":"Outcome","textWithKeyword":"Then user validates ARR is 12 times MRR","stepMatchArguments":[{"group":{"start":22,"value":"12"},"parameterTypeName":"int"}]},{"pwStepLine":67,"gherkinStepLine":52,"keywordType":"Outcome","textWithKeyword":"Then user validates the payment success rate is between 0 and 100","stepMatchArguments":[{"group":{"start":51,"value":"0"},"parameterTypeName":"int"},{"group":{"start":57,"value":"100"},"parameterTypeName":"int"}]}]},
  102 |   {"pwTestLine":72,"pickleLine":65,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to subscription page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":73,"gherkinStepLine":55,"keywordType":"Action","textWithKeyword":"When user clicks the Transactions & Invoices tab","stepMatchArguments":[]},{"pwStepLine":74,"gherkinStepLine":56,"keywordType":"Outcome","textWithKeyword":"Then user validates the transaction history section","stepMatchArguments":[]},{"pwStepLine":75,"gherkinStepLine":57,"keywordType":"Outcome","textWithKeyword":"Then user validates the empty transaction message","stepMatchArguments":[]},{"pwStepLine":76,"gherkinStepLine":58,"keywordType":"Action","textWithKeyword":"When user searches the transaction INV-0001  \"INV-0001\"","stepMatchArguments":[{"group":{"start":34,"value":"0001"},"parameterTypeName":"int"},{"group":{"start":40,"value":"\"INV-0001\"","children":[{"start":41,"value":"INV-0001","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":77,"gherkinStepLine":59,"keywordType":"Action","textWithKeyword":"When user selects every status filter option \"All\"","stepMatchArguments":[{"group":{"start":40,"value":"\"All\"","children":[{"start":41,"value":"All","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":78,"gherkinStepLine":60,"keywordType":"Action","textWithKeyword":"When user selects every gateway filter option \"All\"","stepMatchArguments":[{"group":{"start":41,"value":"\"All\"","children":[{"start":42,"value":"All","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":79,"gherkinStepLine":61,"keywordType":"Action","textWithKeyword":"When user clicks the refresh button","stepMatchArguments":[]}]},
  103 | ]; // bdd-data-end
```