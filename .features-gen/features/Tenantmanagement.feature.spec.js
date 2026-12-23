// Generated from: features\Tenantmanagement.feature
import { test } from "playwright-bdd";

test.describe('HRMS super Admin panel Tenant management', () => {

  test.beforeEach('Background', async ({ Given, page }, testInfo) => { if (testInfo.error) return;
    await Given('user login superadmin page successfully', null, { page }); 
    await Given('user navigates to Tenant management page'); 
  });
  
  test('Verify Tenant management page content', async ({ When, Then }) => { 
    await Then('user validates the Tenant management page content'); 
    await When('user should see Tenant management table with all columns'); 
    await Then('user validates summary cards count with table count'); 
  });

  test.describe('verify Tenant management table content', () => {

    test('Example #1', async ({ When, Then }) => { 
      await Then('user validates the searched tenant details in the table "Test Tenant"'); 
      await When('user selects dropdown to filter the  "Active"'); 
      await Then('user validates the dropdown  "All DB Strategies"'); 
    });

  });

  test.describe('Creating new tenant management', () => {

    test('Example #1', async ({ When, Then }) => { 
      await When('user clicks on Create new tenant button'); 
      await Then('user enters the tenant details ""'); 
      await When('user enters the tenant code "csdvds"'); 
      await Then('user enters the tenant domain "domain"'); 
      await Then('user selects the next step button and validates the tenant creation success message "failure"'); 
    });

    test('Example #2', async ({ When, Then }) => { 
      await When('user clicks on Create new tenant button'); 
      await Then('user enters the tenant details "cliq"'); 
      await When('user enters the tenant code ""'); 
      await Then('user enters the tenant domain "testtenant.com"'); 
      await Then('user selects the next step button and validates the tenant creation success message "failure"'); 
    });

    test('Example #3', async ({ When, Then }) => { 
      await When('user clicks on Create new tenant button'); 
      await Then('user enters the tenant details "Test Tenant"'); 
      await When('user enters the tenant code "TT003"'); 
      await Then('user enters the tenant domain "testtenant.com"'); 
      await Then('user selects the next step button and validates the tenant creation success message "success"'); 
    });

  });

  test.describe('Verify Tenant management  second nextstep content', () => {

    test('Example #1', async ({ When, Then }) => { 
      await When('user clicks on Create new tenant button'); 
      await Then('user enters the officialmail ""'); 
      await When('user enters the officialphone "1234567890"'); 
      await Then('user selecyts the currencytype "USD ($)"'); 
      await Then('user selects the timezone "UTC (Coordinated Universal Time)"'); 
      await When('user selects the next step button and validates the second step content "failure"'); 
    });

    test('Example #2', async ({ When, Then }) => { 
      await When('user clicks on Create new tenant button'); 
      await Then('user enters the officialmail ""'); 
      await When('user enters the officialphone "1234567890"'); 
      await Then('user selecyts the currencytype "USD ($)"'); 
      await Then('user selects the timezone "Asia/Kolkata (IST +5:30)"'); 
      await When('user selects the next step button and validates the second step content "failure"'); 
    });

    test('Example #3', async ({ When, Then }) => { 
      await When('user clicks on Create new tenant button'); 
      await Then('user enters the officialmail "officialmail1@gmail.com"'); 
      await When('user enters the officialphone "1234567890"'); 
      await Then('user selecyts the currencytype "EUR (€)"'); 
      await Then('user selects the timezone "America/Los_Angeles (PST -8:00)"'); 
      await When('user selects the next step button and validates the second step content "success"'); 
    });

  });

  test.describe('Verify Tenant management  third nextstep content', () => {

    test('Example #1', async ({ When, Then }) => { 
      await When('user clicks on Create new tenant button'); 
      await When('user  checks mailid field is  disabled'); 
      await Then('user enters the adminpassword ""'); 
      await When('user selects  the next step button and validates the third step content "failure"'); 
    });

    test('Example #2', async ({ When, Then }) => { 
      await When('user clicks on Create new tenant button'); 
      await When('user  checks mailid field is  disabled'); 
      await Then('user enters the adminpassword "Admin@123!"'); 
      await When('user selects  the next step button and validates the third step content "success"'); 
    });

  });

  test('Verify Tenant management  fourth nextstep content', async ({ When, Then }) => { 
    await When('user clicks on Create new tenant button'); 
    await When('user selects the database type in subscription plan'); 
    await Then('user selects the subscriptiondb  in subscription plan'); 
    await When('user selects the billing cycle  in subscription plan'); 
    await When('user enters the employeelicense number in subscription plan'); 
    await When('user selects the modules and features in subsciption plan'); 
    await Then('user clicks the povision tenant button and validates tenant created successfully'); 
  });

  test('Verify Tenant management  list details', async ({ When, Then }) => { 
    await When('user clicks clicks edit icon eye symbol in the tenant management table'); 
    await Then('user validates the tenant details in the edit page with details'); 
    await When('user clicks activate and suspended button'); 
    await When('use clicks delete trash button symbol and clicks ok'); 
    await Then('user validates the delete tenant managemnt is permanently deleted fom list'); 
  });

});

// == technical section ==

test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('before', { page }));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\Tenantmanagement.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":11,"pickleLine":7,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user navigates to Tenant management page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then user validates the Tenant management page content","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When user should see Tenant management table with all columns","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then user validates summary cards count with table count","stepMatchArguments":[]}]},
  {"pwTestLine":19,"pickleLine":20,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user navigates to Tenant management page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":20,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then user validates the searched tenant details in the table \"Test Tenant\"","stepMatchArguments":[{"group":{"start":56,"value":"\"Test Tenant\"","children":[{"start":57,"value":"Test Tenant","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":21,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"When user selects dropdown to filter the  \"Active\"","stepMatchArguments":[{"group":{"start":37,"value":"\"Active\"","children":[{"start":38,"value":"Active","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":22,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"Then user validates the dropdown  \"All DB Strategies\"","stepMatchArguments":[{"group":{"start":29,"value":"\"All DB Strategies\"","children":[{"start":30,"value":"All DB Strategies","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":29,"pickleLine":33,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user navigates to Tenant management page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":30,"gherkinStepLine":23,"keywordType":"Action","textWithKeyword":"When user clicks on Create new tenant button","stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":24,"keywordType":"Outcome","textWithKeyword":"Then user enters the tenant details \"\"","stepMatchArguments":[{"group":{"start":31,"value":"\"\"","children":[{"start":32,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":32,"gherkinStepLine":25,"keywordType":"Action","textWithKeyword":"When user enters the tenant code \"csdvds\"","stepMatchArguments":[{"group":{"start":28,"value":"\"csdvds\"","children":[{"start":29,"value":"csdvds","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":33,"gherkinStepLine":26,"keywordType":"Outcome","textWithKeyword":"Then user enters the tenant domain \"domain\"","stepMatchArguments":[{"group":{"start":30,"value":"\"domain\"","children":[{"start":31,"value":"domain","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":34,"gherkinStepLine":29,"keywordType":"Outcome","textWithKeyword":"Then user selects the next step button and validates the tenant creation success message \"failure\"","stepMatchArguments":[{"group":{"start":84,"value":"\"failure\"","children":[{"start":85,"value":"failure","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":37,"pickleLine":34,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user navigates to Tenant management page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":38,"gherkinStepLine":23,"keywordType":"Action","textWithKeyword":"When user clicks on Create new tenant button","stepMatchArguments":[]},{"pwStepLine":39,"gherkinStepLine":24,"keywordType":"Outcome","textWithKeyword":"Then user enters the tenant details \"cliq\"","stepMatchArguments":[{"group":{"start":31,"value":"\"cliq\"","children":[{"start":32,"value":"cliq","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":40,"gherkinStepLine":25,"keywordType":"Action","textWithKeyword":"When user enters the tenant code \"\"","stepMatchArguments":[{"group":{"start":28,"value":"\"\"","children":[{"start":29,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":41,"gherkinStepLine":26,"keywordType":"Outcome","textWithKeyword":"Then user enters the tenant domain \"testtenant.com\"","stepMatchArguments":[{"group":{"start":30,"value":"\"testtenant.com\"","children":[{"start":31,"value":"testtenant.com","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":42,"gherkinStepLine":29,"keywordType":"Outcome","textWithKeyword":"Then user selects the next step button and validates the tenant creation success message \"failure\"","stepMatchArguments":[{"group":{"start":84,"value":"\"failure\"","children":[{"start":85,"value":"failure","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":45,"pickleLine":35,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user navigates to Tenant management page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":46,"gherkinStepLine":23,"keywordType":"Action","textWithKeyword":"When user clicks on Create new tenant button","stepMatchArguments":[]},{"pwStepLine":47,"gherkinStepLine":24,"keywordType":"Outcome","textWithKeyword":"Then user enters the tenant details \"Test Tenant\"","stepMatchArguments":[{"group":{"start":31,"value":"\"Test Tenant\"","children":[{"start":32,"value":"Test Tenant","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":48,"gherkinStepLine":25,"keywordType":"Action","textWithKeyword":"When user enters the tenant code \"TT003\"","stepMatchArguments":[{"group":{"start":28,"value":"\"TT003\"","children":[{"start":29,"value":"TT003","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":49,"gherkinStepLine":26,"keywordType":"Outcome","textWithKeyword":"Then user enters the tenant domain \"testtenant.com\"","stepMatchArguments":[{"group":{"start":30,"value":"\"testtenant.com\"","children":[{"start":31,"value":"testtenant.com","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":50,"gherkinStepLine":29,"keywordType":"Outcome","textWithKeyword":"Then user selects the next step button and validates the tenant creation success message \"success\"","stepMatchArguments":[{"group":{"start":84,"value":"\"success\"","children":[{"start":85,"value":"success","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":57,"pickleLine":48,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user navigates to Tenant management page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":58,"gherkinStepLine":39,"keywordType":"Action","textWithKeyword":"When user clicks on Create new tenant button","stepMatchArguments":[]},{"pwStepLine":59,"gherkinStepLine":40,"keywordType":"Outcome","textWithKeyword":"Then user enters the officialmail \"\"","stepMatchArguments":[{"group":{"start":29,"value":"\"\"","children":[{"start":30,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":60,"gherkinStepLine":41,"keywordType":"Action","textWithKeyword":"When user enters the officialphone \"1234567890\"","stepMatchArguments":[{"group":{"start":30,"value":"\"1234567890\"","children":[{"start":31,"value":"1234567890","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":61,"gherkinStepLine":42,"keywordType":"Outcome","textWithKeyword":"Then user selecyts the currencytype \"USD ($)\"","stepMatchArguments":[{"group":{"start":31,"value":"\"USD ($)\"","children":[{"start":32,"value":"USD ($)","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":62,"gherkinStepLine":43,"keywordType":"Outcome","textWithKeyword":"Then user selects the timezone \"UTC (Coordinated Universal Time)\"","stepMatchArguments":[{"group":{"start":26,"value":"\"UTC (Coordinated Universal Time)\"","children":[{"start":27,"value":"UTC (Coordinated Universal Time)","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":63,"gherkinStepLine":44,"keywordType":"Action","textWithKeyword":"When user selects the next step button and validates the second step content \"failure\"","stepMatchArguments":[{"group":{"start":72,"value":"\"failure\"","children":[{"start":73,"value":"failure","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":66,"pickleLine":49,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user navigates to Tenant management page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":67,"gherkinStepLine":39,"keywordType":"Action","textWithKeyword":"When user clicks on Create new tenant button","stepMatchArguments":[]},{"pwStepLine":68,"gherkinStepLine":40,"keywordType":"Outcome","textWithKeyword":"Then user enters the officialmail \"\"","stepMatchArguments":[{"group":{"start":29,"value":"\"\"","children":[{"start":30,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":69,"gherkinStepLine":41,"keywordType":"Action","textWithKeyword":"When user enters the officialphone \"1234567890\"","stepMatchArguments":[{"group":{"start":30,"value":"\"1234567890\"","children":[{"start":31,"value":"1234567890","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":70,"gherkinStepLine":42,"keywordType":"Outcome","textWithKeyword":"Then user selecyts the currencytype \"USD ($)\"","stepMatchArguments":[{"group":{"start":31,"value":"\"USD ($)\"","children":[{"start":32,"value":"USD ($)","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":71,"gherkinStepLine":43,"keywordType":"Outcome","textWithKeyword":"Then user selects the timezone \"Asia/Kolkata (IST +5:30)\"","stepMatchArguments":[{"group":{"start":26,"value":"\"Asia/Kolkata (IST +5:30)\"","children":[{"start":27,"value":"Asia/Kolkata (IST +5:30)","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":72,"gherkinStepLine":44,"keywordType":"Action","textWithKeyword":"When user selects the next step button and validates the second step content \"failure\"","stepMatchArguments":[{"group":{"start":72,"value":"\"failure\"","children":[{"start":73,"value":"failure","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":75,"pickleLine":50,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user navigates to Tenant management page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":76,"gherkinStepLine":39,"keywordType":"Action","textWithKeyword":"When user clicks on Create new tenant button","stepMatchArguments":[]},{"pwStepLine":77,"gherkinStepLine":40,"keywordType":"Outcome","textWithKeyword":"Then user enters the officialmail \"officialmail1@gmail.com\"","stepMatchArguments":[{"group":{"start":29,"value":"\"officialmail1@gmail.com\"","children":[{"start":30,"value":"officialmail1@gmail.com","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":78,"gherkinStepLine":41,"keywordType":"Action","textWithKeyword":"When user enters the officialphone \"1234567890\"","stepMatchArguments":[{"group":{"start":30,"value":"\"1234567890\"","children":[{"start":31,"value":"1234567890","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":79,"gherkinStepLine":42,"keywordType":"Outcome","textWithKeyword":"Then user selecyts the currencytype \"EUR (€)\"","stepMatchArguments":[{"group":{"start":31,"value":"\"EUR (€)\"","children":[{"start":32,"value":"EUR (€)","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":80,"gherkinStepLine":43,"keywordType":"Outcome","textWithKeyword":"Then user selects the timezone \"America/Los_Angeles (PST -8:00)\"","stepMatchArguments":[{"group":{"start":26,"value":"\"America/Los_Angeles (PST -8:00)\"","children":[{"start":27,"value":"America/Los_Angeles (PST -8:00)","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":81,"gherkinStepLine":44,"keywordType":"Action","textWithKeyword":"When user selects the next step button and validates the second step content \"success\"","stepMatchArguments":[{"group":{"start":72,"value":"\"success\"","children":[{"start":73,"value":"success","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":88,"pickleLine":61,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user navigates to Tenant management page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":89,"gherkinStepLine":54,"keywordType":"Action","textWithKeyword":"When user clicks on Create new tenant button","stepMatchArguments":[]},{"pwStepLine":90,"gherkinStepLine":55,"keywordType":"Action","textWithKeyword":"When user  checks mailid field is  disabled","stepMatchArguments":[]},{"pwStepLine":91,"gherkinStepLine":56,"keywordType":"Outcome","textWithKeyword":"Then user enters the adminpassword \"\"","stepMatchArguments":[{"group":{"start":30,"value":"\"\"","children":[{"start":31,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":92,"gherkinStepLine":57,"keywordType":"Action","textWithKeyword":"When user selects  the next step button and validates the third step content \"failure\"","stepMatchArguments":[{"group":{"start":72,"value":"\"failure\"","children":[{"start":73,"value":"failure","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":95,"pickleLine":62,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user navigates to Tenant management page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":96,"gherkinStepLine":54,"keywordType":"Action","textWithKeyword":"When user clicks on Create new tenant button","stepMatchArguments":[]},{"pwStepLine":97,"gherkinStepLine":55,"keywordType":"Action","textWithKeyword":"When user  checks mailid field is  disabled","stepMatchArguments":[]},{"pwStepLine":98,"gherkinStepLine":56,"keywordType":"Outcome","textWithKeyword":"Then user enters the adminpassword \"Admin@123!\"","stepMatchArguments":[{"group":{"start":30,"value":"\"Admin@123!\"","children":[{"start":31,"value":"Admin@123!","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":99,"gherkinStepLine":57,"keywordType":"Action","textWithKeyword":"When user selects  the next step button and validates the third step content \"success\"","stepMatchArguments":[{"group":{"start":72,"value":"\"success\"","children":[{"start":73,"value":"success","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":104,"pickleLine":65,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user navigates to Tenant management page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":105,"gherkinStepLine":66,"keywordType":"Action","textWithKeyword":"When user clicks on Create new tenant button","stepMatchArguments":[]},{"pwStepLine":106,"gherkinStepLine":67,"keywordType":"Action","textWithKeyword":"When user selects the database type in subscription plan","stepMatchArguments":[]},{"pwStepLine":107,"gherkinStepLine":68,"keywordType":"Outcome","textWithKeyword":"Then user selects the subscriptiondb  in subscription plan","stepMatchArguments":[]},{"pwStepLine":108,"gherkinStepLine":69,"keywordType":"Action","textWithKeyword":"When user selects the billing cycle  in subscription plan","stepMatchArguments":[]},{"pwStepLine":109,"gherkinStepLine":70,"keywordType":"Action","textWithKeyword":"When user enters the employeelicense number in subscription plan","stepMatchArguments":[]},{"pwStepLine":110,"gherkinStepLine":71,"keywordType":"Action","textWithKeyword":"When user selects the modules and features in subsciption plan","stepMatchArguments":[]},{"pwStepLine":111,"gherkinStepLine":72,"keywordType":"Outcome","textWithKeyword":"Then user clicks the povision tenant button and validates tenant created successfully","stepMatchArguments":[]}]},
  {"pwTestLine":114,"pickleLine":74,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user navigates to Tenant management page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":115,"gherkinStepLine":75,"keywordType":"Action","textWithKeyword":"When user clicks clicks edit icon eye symbol in the tenant management table","stepMatchArguments":[]},{"pwStepLine":116,"gherkinStepLine":76,"keywordType":"Outcome","textWithKeyword":"Then user validates the tenant details in the edit page with details","stepMatchArguments":[]},{"pwStepLine":117,"gherkinStepLine":77,"keywordType":"Action","textWithKeyword":"When user clicks activate and suspended button","stepMatchArguments":[]},{"pwStepLine":118,"gherkinStepLine":78,"keywordType":"Action","textWithKeyword":"When use clicks delete trash button symbol and clicks ok","stepMatchArguments":[]},{"pwStepLine":119,"gherkinStepLine":79,"keywordType":"Outcome","textWithKeyword":"Then user validates the delete tenant managemnt is permanently deleted fom list","stepMatchArguments":[]}]},
]; // bdd-data-end