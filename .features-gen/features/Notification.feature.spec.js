// Generated from: features\Notification.feature
import { test } from "playwright-bdd";

test.describe('HRMS super Admin panel Notification module', () => {

  test.beforeEach('Background', async ({ Given, When, page }, testInfo) => { if (testInfo.error) return;
    await Given('user login superadmin page successfully', null, { page }); 
    await When('user navigates to Notification page'); 
  });
  
  test('Verify Notification page content', async ({ When, Then }) => { 
    await Then('user validates the Notification page content'); 
    await When('user should see Notification table with all columns'); 
    await When('user clicks the New template button and validates the New template page content'); 
  });

  test.describe('Creating new notification template', () => {

    test('Example #1', async ({ When, Then }) => { 
      await When('user clicks the New template button and validates the New template page content'); 
      await Then('user enters the templatename ""'); 
      await When('user enters the category "Test Category"'); 
      await When('user enters the Emailsubject ""'); 
      await When('user enters the messagecontent ""'); 
      await Then('user enters the Dynamicvariables ""'); 
      await Then('user selects the next step button and validates the notification creation success message "failure"'); 
    });

    test('Example #2', async ({ When, Then }) => { 
      await When('user clicks the New template button and validates the New template page content'); 
      await Then('user enters the templatename "Test Template"'); 
      await When('user enters the category "Test Category"'); 
      await When('user enters the Emailsubject "Test Subject"'); 
      await When('user enters the messagecontent "Test Message"'); 
      await Then('user enters the Dynamicvariables "{variable1}, {variable2}"'); 
      await Then('user selects the next step button and validates the notification creation success message "success"'); 
    });

  });

  test.describe('verify notification template cfreation', () => {

    test('Example #1', async ({ When, Then }) => { 
      await Then('user validates created notification template reflected in the list'); 
      await When('user search the template name in search box ""'); 
      await Then('user validates the searched notification template details "" in the table "failure"'); 
    });

    test('Example #2', async ({ When, Then }) => { 
      await Then('user validates created notification template reflected in the list'); 
      await When('user search the template name in search box "Welcome"'); 
      await Then('user validates the searched notification template details "Welcome" in the table "success"'); 
    });

  });

  test.describe('Verify notification template edit option', () => {

    test('Example #1', async ({ When, Then }) => { 
      await When('user clicks edit button and validates the notification edit page content'); 
      await Then('user enters the templatename ""'); 
      await When('user enters the category "Test Category"'); 
      await When('user enters the Emailsubject ""'); 
      await When('user enters the messagecontent ""'); 
      await Then('user enters the Dynamicvariables ""'); 
      await Then('user selects the next step button and validates the notification updated success message "failure"'); 
    });

    test('Example #2', async ({ When, Then }) => { 
      await When('user clicks edit button and validates the notification edit page content'); 
      await Then('user enters the templatename "Test Template Updated"'); 
      await When('user enters the category "Test Category Updated"'); 
      await When('user enters the Emailsubject "Test Subject Updated"'); 
      await When('user enters the messagecontent "Test Message Updated"'); 
      await Then('user enters the Dynamicvariables "{variable1}, {variable2}"'); 
      await Then('user selects the next step button and validates the notification updated success message "success"'); 
    });

  });

  test('Verify notification template delete option', async ({ When, page }) => { 
    await When('user clicks delete button and validates the notification delete confirmation message', null, { page }); 
    await When('user clicks on the confirm delete button and validates the notification deleted confirmation message'); 
  });

});

// == technical section ==

test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('before', { page }));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\Notification.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":11,"pickleLine":7,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to Notification page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then user validates the Notification page content","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When user should see Notification table with all columns","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"When user clicks the New template button and validates the New template page content","stepMatchArguments":[]}]},
  {"pwTestLine":19,"pickleLine":23,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to Notification page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":20,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When user clicks the New template button and validates the New template page content","stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then user enters the templatename \"\"","stepMatchArguments":[{"group":{"start":29,"value":"\"\"","children":[{"start":30,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":22,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"When user enters the category \"Test Category\"","stepMatchArguments":[{"group":{"start":25,"value":"\"Test Category\"","children":[{"start":26,"value":"Test Category","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":23,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"When user enters the Emailsubject \"\"","stepMatchArguments":[{"group":{"start":29,"value":"\"\"","children":[{"start":30,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":24,"gherkinStepLine":17,"keywordType":"Action","textWithKeyword":"When user enters the messagecontent \"\"","stepMatchArguments":[{"group":{"start":31,"value":"\"\"","children":[{"start":32,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":25,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"Then user enters the Dynamicvariables \"\"","stepMatchArguments":[{"group":{"start":33,"value":"\"\"","children":[{"start":34,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":26,"gherkinStepLine":19,"keywordType":"Outcome","textWithKeyword":"Then user selects the next step button and validates the notification creation success message \"failure\"","stepMatchArguments":[{"group":{"start":90,"value":"\"failure\"","children":[{"start":91,"value":"failure","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":29,"pickleLine":24,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to Notification page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":30,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When user clicks the New template button and validates the New template page content","stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then user enters the templatename \"Test Template\"","stepMatchArguments":[{"group":{"start":29,"value":"\"Test Template\"","children":[{"start":30,"value":"Test Template","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":32,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"When user enters the category \"Test Category\"","stepMatchArguments":[{"group":{"start":25,"value":"\"Test Category\"","children":[{"start":26,"value":"Test Category","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":33,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"When user enters the Emailsubject \"Test Subject\"","stepMatchArguments":[{"group":{"start":29,"value":"\"Test Subject\"","children":[{"start":30,"value":"Test Subject","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":34,"gherkinStepLine":17,"keywordType":"Action","textWithKeyword":"When user enters the messagecontent \"Test Message\"","stepMatchArguments":[{"group":{"start":31,"value":"\"Test Message\"","children":[{"start":32,"value":"Test Message","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":35,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"Then user enters the Dynamicvariables \"{variable1}, {variable2}\"","stepMatchArguments":[{"group":{"start":33,"value":"\"{variable1}, {variable2}\"","children":[{"start":34,"value":"{variable1}, {variable2}","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":36,"gherkinStepLine":19,"keywordType":"Outcome","textWithKeyword":"Then user selects the next step button and validates the notification creation success message \"success\"","stepMatchArguments":[{"group":{"start":90,"value":"\"success\"","children":[{"start":91,"value":"success","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":43,"pickleLine":32,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to Notification page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":44,"gherkinStepLine":26,"keywordType":"Outcome","textWithKeyword":"Then user validates created notification template reflected in the list","stepMatchArguments":[]},{"pwStepLine":45,"gherkinStepLine":27,"keywordType":"Action","textWithKeyword":"When user search the template name in search box \"\"","stepMatchArguments":[{"group":{"start":44,"value":"\"\"","children":[{"start":45,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":46,"gherkinStepLine":28,"keywordType":"Outcome","textWithKeyword":"Then user validates the searched notification template details \"\" in the table \"failure\"","stepMatchArguments":[{"group":{"start":58,"value":"\"\"","children":[{"start":59,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":74,"value":"\"failure\"","children":[{"start":75,"value":"failure","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":49,"pickleLine":33,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to Notification page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":50,"gherkinStepLine":26,"keywordType":"Outcome","textWithKeyword":"Then user validates created notification template reflected in the list","stepMatchArguments":[]},{"pwStepLine":51,"gherkinStepLine":27,"keywordType":"Action","textWithKeyword":"When user search the template name in search box \"Welcome\"","stepMatchArguments":[{"group":{"start":44,"value":"\"Welcome\"","children":[{"start":45,"value":"Welcome","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":52,"gherkinStepLine":28,"keywordType":"Outcome","textWithKeyword":"Then user validates the searched notification template details \"Welcome\" in the table \"success\"","stepMatchArguments":[{"group":{"start":58,"value":"\"Welcome\"","children":[{"start":59,"value":"Welcome","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":81,"value":"\"success\"","children":[{"start":82,"value":"success","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":59,"pickleLine":46,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to Notification page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":60,"gherkinStepLine":36,"keywordType":"Action","textWithKeyword":"When user clicks edit button and validates the notification edit page content","stepMatchArguments":[]},{"pwStepLine":61,"gherkinStepLine":37,"keywordType":"Outcome","textWithKeyword":"Then user enters the templatename \"\"","stepMatchArguments":[{"group":{"start":29,"value":"\"\"","children":[{"start":30,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":62,"gherkinStepLine":38,"keywordType":"Action","textWithKeyword":"When user enters the category \"Test Category\"","stepMatchArguments":[{"group":{"start":25,"value":"\"Test Category\"","children":[{"start":26,"value":"Test Category","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":63,"gherkinStepLine":39,"keywordType":"Action","textWithKeyword":"When user enters the Emailsubject \"\"","stepMatchArguments":[{"group":{"start":29,"value":"\"\"","children":[{"start":30,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":64,"gherkinStepLine":40,"keywordType":"Action","textWithKeyword":"When user enters the messagecontent \"\"","stepMatchArguments":[{"group":{"start":31,"value":"\"\"","children":[{"start":32,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":65,"gherkinStepLine":41,"keywordType":"Outcome","textWithKeyword":"Then user enters the Dynamicvariables \"\"","stepMatchArguments":[{"group":{"start":33,"value":"\"\"","children":[{"start":34,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":66,"gherkinStepLine":42,"keywordType":"Outcome","textWithKeyword":"Then user selects the next step button and validates the notification updated success message \"failure\"","stepMatchArguments":[{"group":{"start":89,"value":"\"failure\"","children":[{"start":90,"value":"failure","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":69,"pickleLine":47,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to Notification page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":70,"gherkinStepLine":36,"keywordType":"Action","textWithKeyword":"When user clicks edit button and validates the notification edit page content","stepMatchArguments":[]},{"pwStepLine":71,"gherkinStepLine":37,"keywordType":"Outcome","textWithKeyword":"Then user enters the templatename \"Test Template Updated\"","stepMatchArguments":[{"group":{"start":29,"value":"\"Test Template Updated\"","children":[{"start":30,"value":"Test Template Updated","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":72,"gherkinStepLine":38,"keywordType":"Action","textWithKeyword":"When user enters the category \"Test Category Updated\"","stepMatchArguments":[{"group":{"start":25,"value":"\"Test Category Updated\"","children":[{"start":26,"value":"Test Category Updated","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":73,"gherkinStepLine":39,"keywordType":"Action","textWithKeyword":"When user enters the Emailsubject \"Test Subject Updated\"","stepMatchArguments":[{"group":{"start":29,"value":"\"Test Subject Updated\"","children":[{"start":30,"value":"Test Subject Updated","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":74,"gherkinStepLine":40,"keywordType":"Action","textWithKeyword":"When user enters the messagecontent \"Test Message Updated\"","stepMatchArguments":[{"group":{"start":31,"value":"\"Test Message Updated\"","children":[{"start":32,"value":"Test Message Updated","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":75,"gherkinStepLine":41,"keywordType":"Outcome","textWithKeyword":"Then user enters the Dynamicvariables \"{variable1}, {variable2}\"","stepMatchArguments":[{"group":{"start":33,"value":"\"{variable1}, {variable2}\"","children":[{"start":34,"value":"{variable1}, {variable2}","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":76,"gherkinStepLine":42,"keywordType":"Outcome","textWithKeyword":"Then user selects the next step button and validates the notification updated success message \"success\"","stepMatchArguments":[{"group":{"start":89,"value":"\"success\"","children":[{"start":90,"value":"success","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":81,"pickleLine":49,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to Notification page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":82,"gherkinStepLine":50,"keywordType":"Action","textWithKeyword":"When user clicks delete button and validates the notification delete confirmation message","stepMatchArguments":[]},{"pwStepLine":83,"gherkinStepLine":51,"keywordType":"Action","textWithKeyword":"When user clicks on the confirm delete button and validates the notification deleted confirmation message","stepMatchArguments":[]}]},
]; // bdd-data-end