// Generated from: features\Features.feature
import { test } from "playwright-bdd";

test.describe('HRMS super Admin panel', () => {

  test.describe('HRMS super Admin login functionality', () => {

    test('Example #1', async ({ Given, When, Then, And, page }) => { 
      await Given('User is on  super admin login page', null, { page }); 
      await When('User enters super admin Email id ""'); 
      await When('user enters super admin password "SuperAdmin@123!"'); 
      await Then('user validates the visible eye symbol of password'); 
      await And('user clicks Remember session'); 
      await Then('user validates the login functionality "Emptyfailure"', null, { page }); 
    });

    test('Example #2', async ({ Given, When, Then, And, page }) => { 
      await Given('User is on  super admin login page', null, { page }); 
      await When('User enters super admin Email id "super@hrms.com"'); 
      await When('user enters super admin password "SuperAdmin@123!"'); 
      await Then('user validates the visible eye symbol of password'); 
      await And('user clicks Remember session'); 
      await Then('user validates the login functionality "failure"', null, { page }); 
    });

    test('Example #3', async ({ Given, When, Then, And, page }) => { 
      await Given('User is on  super admin login page', null, { page }); 
      await When('User enters super admin Email id "superadmin@hrms.com"'); 
      await When('user enters super admin password "super@123"'); 
      await Then('user validates the visible eye symbol of password'); 
      await And('user clicks Remember session'); 
      await Then('user validates the login functionality "failure"', null, { page }); 
    });

    test('Example #4', async ({ Given, When, Then, And, page }) => { 
      await Given('User is on  super admin login page', null, { page }); 
      await When('User enters super admin Email id "superadmin@hrms.com"'); 
      await When('user enters super admin password "SuperAdmin@123!"'); 
      await Then('user validates the visible eye symbol of password'); 
      await And('user clicks Remember session'); 
      await Then('user validates the login functionality "Success"', null, { page }); 
    });

  });

});

// == technical section ==

test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('before', { page }));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\Features.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":8,"pickleLine":13,"tags":[],"steps":[{"pwStepLine":9,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given User is on  super admin login page","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When User enters super admin Email id \"\"","stepMatchArguments":[{"group":{"start":33,"value":"\"\"","children":[{"start":34,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user enters super admin password \"SuperAdmin@123!\"","stepMatchArguments":[{"group":{"start":33,"value":"\"SuperAdmin@123!\"","children":[{"start":34,"value":"SuperAdmin@123!","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":12,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then user validates the visible eye symbol of password","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"And user clicks Remember session","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user validates the login functionality \"Emptyfailure\"","stepMatchArguments":[{"group":{"start":39,"value":"\"Emptyfailure\"","children":[{"start":40,"value":"Emptyfailure","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":17,"pickleLine":14,"tags":[],"steps":[{"pwStepLine":18,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given User is on  super admin login page","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When User enters super admin Email id \"super@hrms.com\"","stepMatchArguments":[{"group":{"start":33,"value":"\"super@hrms.com\"","children":[{"start":34,"value":"super@hrms.com","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":20,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user enters super admin password \"SuperAdmin@123!\"","stepMatchArguments":[{"group":{"start":33,"value":"\"SuperAdmin@123!\"","children":[{"start":34,"value":"SuperAdmin@123!","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":21,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then user validates the visible eye symbol of password","stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"And user clicks Remember session","stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user validates the login functionality \"failure\"","stepMatchArguments":[{"group":{"start":39,"value":"\"failure\"","children":[{"start":40,"value":"failure","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":26,"pickleLine":15,"tags":[],"steps":[{"pwStepLine":27,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given User is on  super admin login page","stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When User enters super admin Email id \"superadmin@hrms.com\"","stepMatchArguments":[{"group":{"start":33,"value":"\"superadmin@hrms.com\"","children":[{"start":34,"value":"superadmin@hrms.com","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":29,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user enters super admin password \"super@123\"","stepMatchArguments":[{"group":{"start":33,"value":"\"super@123\"","children":[{"start":34,"value":"super@123","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":30,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then user validates the visible eye symbol of password","stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"And user clicks Remember session","stepMatchArguments":[]},{"pwStepLine":32,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user validates the login functionality \"failure\"","stepMatchArguments":[{"group":{"start":39,"value":"\"failure\"","children":[{"start":40,"value":"failure","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":35,"pickleLine":16,"tags":[],"steps":[{"pwStepLine":36,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given User is on  super admin login page","stepMatchArguments":[]},{"pwStepLine":37,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When User enters super admin Email id \"superadmin@hrms.com\"","stepMatchArguments":[{"group":{"start":33,"value":"\"superadmin@hrms.com\"","children":[{"start":34,"value":"superadmin@hrms.com","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":38,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user enters super admin password \"SuperAdmin@123!\"","stepMatchArguments":[{"group":{"start":33,"value":"\"SuperAdmin@123!\"","children":[{"start":34,"value":"SuperAdmin@123!","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":39,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then user validates the visible eye symbol of password","stepMatchArguments":[]},{"pwStepLine":40,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"And user clicks Remember session","stepMatchArguments":[]},{"pwStepLine":41,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user validates the login functionality \"Success\"","stepMatchArguments":[{"group":{"start":39,"value":"\"Success\"","children":[{"start":40,"value":"Success","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end