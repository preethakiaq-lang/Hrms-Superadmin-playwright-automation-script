// Generated from: features\Useroles.feature
import { test } from "playwright-bdd";

test.describe('HRMS super Admin panel userandroles management', () => {

  test.beforeEach('Background', async ({ Given, page }, testInfo) => { if (testInfo.error) return;
    await Given('user login superadmin page successfully', null, { page }); 
    await Given('user navigates to user and roles management page'); 
  });
  
  test.describe('Verify roles management page contentent', () => {

    test('Example #1', async ({ When, Then }) => { 
      await When('user selects the user directories from navigation menu'); 
      await Then('user validates the user and roles management page content'); 
      await When('user validates the summary cards details in user management page menu'); 
      await When('user selects the add to platformuser button'); 
      await When('user enters the emailAddress in the emailfield ""'); 
      await When('user enters the initialpassword in the field  ""'); 
      await When('user  enters the phonenumber in the field  ""'); 
      await Then('user validates with platform  created  with status  "failure"'); 
    });

    test('Example #2', async ({ When, Then }) => { 
      await When('user selects the user directories from navigation menu'); 
      await Then('user validates the user and roles management page content'); 
      await When('user validates the summary cards details in user management page menu'); 
      await When('user selects the add to platformuser button'); 
      await When('user enters the emailAddress in the emailfield ""'); 
      await When('user enters the initialpassword in the field  ""'); 
      await When('user  enters the phonenumber in the field  "adcfbgg"'); 
      await Then('user validates with platform  created  with status  "failure"'); 
    });

    test('Example #3', async ({ When, Then }) => { 
      await When('user selects the user directories from navigation menu'); 
      await Then('user validates the user and roles management page content'); 
      await When('user validates the summary cards details in user management page menu'); 
      await When('user selects the add to platformuser button'); 
      await When('user enters the emailAddress in the emailfield "company1@gmail.com"'); 
      await When('user enters the initialpassword in the field  "123456789"'); 
      await When('user  enters the phonenumber in the field  "8610966452"'); 
      await Then('user validates with platform  created  with status  "success"'); 
    });

  });

  test.describe('Verify role management and permission directories', () => {

    test('Example #1', async ({ When, Then }) => { 
      await When('user selects the user directories from navigation menu'); 
      await When('user selects the rolemanagement tab menu'); 
      await When('user clicks create new role button'); 
      await Then('user enters the rolename ""'); 
      await When('user enters the description ""'); 
      await When('user selects the attachment checkbox'); 
      await Then('user validates with platform  created    "failure"'); 
    });

    test('Example #2', async ({ When, Then }) => { 
      await When('user selects the user directories from navigation menu'); 
      await When('user selects the rolemanagement tab menu'); 
      await When('user clicks create new role button'); 
      await Then('user enters the rolename "Test Role"'); 
      await When('user enters the description "This is a test role description"'); 
      await When('user selects the attachment checkbox'); 
      await Then('user validates with platform  created    "success"'); 
    });

  });

  test('Verify userrole permission directories', async ({ When, Then }) => { 
    await When('user selects the user directories from navigation menu'); 
    await When('user clicks the permissionmanagement tab menu'); 
    await Then('user validates the permissionmanagement page content'); 
  });

});

// == technical section ==

test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('before', { page }));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\Useroles.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":13,"pickleLine":20,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user navigates to user and roles management page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When user selects the user directories from navigation menu","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then user validates the user and roles management page content","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When user validates the summary cards details in user management page menu","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When user selects the add to platformuser button","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When user enters the emailAddress in the emailfield \"\"","stepMatchArguments":[{"group":{"start":47,"value":"\"\"","children":[{"start":48,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":19,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"When user enters the initialpassword in the field  \"\"","stepMatchArguments":[{"group":{"start":46,"value":"\"\"","children":[{"start":47,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":20,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"When user  enters the phonenumber in the field  \"\"","stepMatchArguments":[{"group":{"start":43,"value":"\"\"","children":[{"start":44,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":21,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"Then user validates with platform  created  with status  \"failure\"","stepMatchArguments":[{"group":{"start":52,"value":"\"failure\"","children":[{"start":53,"value":"failure","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":24,"pickleLine":21,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user navigates to user and roles management page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":25,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When user selects the user directories from navigation menu","stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then user validates the user and roles management page content","stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When user validates the summary cards details in user management page menu","stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When user selects the add to platformuser button","stepMatchArguments":[]},{"pwStepLine":29,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When user enters the emailAddress in the emailfield \"\"","stepMatchArguments":[{"group":{"start":47,"value":"\"\"","children":[{"start":48,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":30,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"When user enters the initialpassword in the field  \"\"","stepMatchArguments":[{"group":{"start":46,"value":"\"\"","children":[{"start":47,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":31,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"When user  enters the phonenumber in the field  \"adcfbgg\"","stepMatchArguments":[{"group":{"start":43,"value":"\"adcfbgg\"","children":[{"start":44,"value":"adcfbgg","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":32,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"Then user validates with platform  created  with status  \"failure\"","stepMatchArguments":[{"group":{"start":52,"value":"\"failure\"","children":[{"start":53,"value":"failure","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":35,"pickleLine":22,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user navigates to user and roles management page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When user selects the user directories from navigation menu","stepMatchArguments":[]},{"pwStepLine":37,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then user validates the user and roles management page content","stepMatchArguments":[]},{"pwStepLine":38,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When user validates the summary cards details in user management page menu","stepMatchArguments":[]},{"pwStepLine":39,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When user selects the add to platformuser button","stepMatchArguments":[]},{"pwStepLine":40,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When user enters the emailAddress in the emailfield \"company1@gmail.com\"","stepMatchArguments":[{"group":{"start":47,"value":"\"company1@gmail.com\"","children":[{"start":48,"value":"company1@gmail.com","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":41,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"When user enters the initialpassword in the field  \"123456789\"","stepMatchArguments":[{"group":{"start":46,"value":"\"123456789\"","children":[{"start":47,"value":"123456789","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":42,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"When user  enters the phonenumber in the field  \"8610966452\"","stepMatchArguments":[{"group":{"start":43,"value":"\"8610966452\"","children":[{"start":44,"value":"8610966452","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":43,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"Then user validates with platform  created  with status  \"success\"","stepMatchArguments":[{"group":{"start":52,"value":"\"success\"","children":[{"start":53,"value":"success","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":50,"pickleLine":36,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user navigates to user and roles management page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":51,"gherkinStepLine":26,"keywordType":"Action","textWithKeyword":"When user selects the user directories from navigation menu","stepMatchArguments":[]},{"pwStepLine":52,"gherkinStepLine":27,"keywordType":"Action","textWithKeyword":"When user selects the rolemanagement tab menu","stepMatchArguments":[]},{"pwStepLine":53,"gherkinStepLine":28,"keywordType":"Action","textWithKeyword":"When user clicks create new role button","stepMatchArguments":[]},{"pwStepLine":54,"gherkinStepLine":29,"keywordType":"Outcome","textWithKeyword":"Then user enters the rolename \"\"","stepMatchArguments":[{"group":{"start":25,"value":"\"\"","children":[{"start":26,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":55,"gherkinStepLine":30,"keywordType":"Action","textWithKeyword":"When user enters the description \"\"","stepMatchArguments":[{"group":{"start":28,"value":"\"\"","children":[{"start":29,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":56,"gherkinStepLine":31,"keywordType":"Action","textWithKeyword":"When user selects the attachment checkbox","stepMatchArguments":[]},{"pwStepLine":57,"gherkinStepLine":32,"keywordType":"Outcome","textWithKeyword":"Then user validates with platform  created    \"failure\"","stepMatchArguments":[{"group":{"start":41,"value":"\"failure\"","children":[{"start":42,"value":"failure","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":60,"pickleLine":37,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user navigates to user and roles management page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":61,"gherkinStepLine":26,"keywordType":"Action","textWithKeyword":"When user selects the user directories from navigation menu","stepMatchArguments":[]},{"pwStepLine":62,"gherkinStepLine":27,"keywordType":"Action","textWithKeyword":"When user selects the rolemanagement tab menu","stepMatchArguments":[]},{"pwStepLine":63,"gherkinStepLine":28,"keywordType":"Action","textWithKeyword":"When user clicks create new role button","stepMatchArguments":[]},{"pwStepLine":64,"gherkinStepLine":29,"keywordType":"Outcome","textWithKeyword":"Then user enters the rolename \"Test Role\"","stepMatchArguments":[{"group":{"start":25,"value":"\"Test Role\"","children":[{"start":26,"value":"Test Role","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":65,"gherkinStepLine":30,"keywordType":"Action","textWithKeyword":"When user enters the description \"This is a test role description\"","stepMatchArguments":[{"group":{"start":28,"value":"\"This is a test role description\"","children":[{"start":29,"value":"This is a test role description","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":66,"gherkinStepLine":31,"keywordType":"Action","textWithKeyword":"When user selects the attachment checkbox","stepMatchArguments":[]},{"pwStepLine":67,"gherkinStepLine":32,"keywordType":"Outcome","textWithKeyword":"Then user validates with platform  created    \"success\"","stepMatchArguments":[{"group":{"start":41,"value":"\"success\"","children":[{"start":42,"value":"success","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":72,"pickleLine":40,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user navigates to user and roles management page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":73,"gherkinStepLine":41,"keywordType":"Action","textWithKeyword":"When user selects the user directories from navigation menu","stepMatchArguments":[]},{"pwStepLine":74,"gherkinStepLine":42,"keywordType":"Action","textWithKeyword":"When user clicks the permissionmanagement tab menu","stepMatchArguments":[]},{"pwStepLine":75,"gherkinStepLine":43,"keywordType":"Outcome","textWithKeyword":"Then user validates the permissionmanagement page content","stepMatchArguments":[]}]},
]; // bdd-data-end