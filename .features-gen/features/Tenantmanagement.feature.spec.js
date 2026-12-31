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

  test.describe('Add new tenant in tenantmanagment', () => {

    test('Example #1', async ({ When, And }) => { 
      await When('user clicks on Create new tenant button'); 
      await And('user fills the tenant wizard up to step "1" with the details', {"dataTable":{"rows":[{"cells":[{"value":"tenantname"},{"value":""}]},{"cells":[{"value":"tenantcode"},{"value":"csdvds"}]},{"cells":[{"value":"domainname"},{"value":"domain"}]},{"cells":[{"value":"industrytype"},{"value":"Technology & Software"}]},{"cells":[{"value":"countrytype"},{"value":"United States"}]},{"cells":[{"value":"officialmail"},{"value":""}]},{"cells":[{"value":"officialphone"},{"value":""}]},{"cells":[{"value":"currencytype"},{"value":""}]},{"cells":[{"value":"timezone"},{"value":""}]},{"cells":[{"value":"adminpassword"},{"value":""}]},{"cells":[{"value":"databasetype"},{"value":"REPLACE_DB_TYPE"}]},{"cells":[{"value":"subscription"},{"value":"Professional ($49/seat)"}]},{"cells":[{"value":"billingcycle"},{"value":"Monthly"}]},{"cells":[{"value":"licences"},{"value":"50"}]},{"cells":[{"value":"module"},{"value":"Recruitment"}]}]}}); 
    });

    test('Example #2', async ({ When, And }) => { 
      await When('user clicks on Create new tenant button'); 
      await And('user fills the tenant wizard up to step "2" with the details', {"dataTable":{"rows":[{"cells":[{"value":"tenantname"},{"value":"Test Tenant"}]},{"cells":[{"value":"tenantcode"},{"value":"TT003"}]},{"cells":[{"value":"domainname"},{"value":"testtenant"}]},{"cells":[{"value":"industrytype"},{"value":"Healthcare & Pharma"}]},{"cells":[{"value":"countrytype"},{"value":"India"}]},{"cells":[{"value":"officialmail"},{"value":""}]},{"cells":[{"value":"officialphone"},{"value":"1234567890"}]},{"cells":[{"value":"currencytype"},{"value":"USD ($)"}]},{"cells":[{"value":"timezone"},{"value":"UTC (Coordinated Universal Time)"}]},{"cells":[{"value":"adminpassword"},{"value":""}]},{"cells":[{"value":"databasetype"},{"value":"REPLACE_DB_TYPE"}]},{"cells":[{"value":"subscription"},{"value":"Professional ($49/seat)"}]},{"cells":[{"value":"billingcycle"},{"value":"Monthly"}]},{"cells":[{"value":"licences"},{"value":"50"}]},{"cells":[{"value":"module"},{"value":"Recruitment"}]}]}}); 
    });

    test('Example #3', async ({ When, And }) => { 
      await When('user clicks on Create new tenant button'); 
      await And('user fills the tenant wizard up to step "3" with the details', {"dataTable":{"rows":[{"cells":[{"value":"tenantname"},{"value":"Test Tenant"}]},{"cells":[{"value":"tenantcode"},{"value":"TT003"}]},{"cells":[{"value":"domainname"},{"value":"testtenant"}]},{"cells":[{"value":"industrytype"},{"value":"Healthcare & Pharma"}]},{"cells":[{"value":"countrytype"},{"value":"India"}]},{"cells":[{"value":"officialmail"},{"value":"officialmail1@gmail.com"}]},{"cells":[{"value":"officialphone"},{"value":"1234567890"}]},{"cells":[{"value":"currencytype"},{"value":"EUR (€)"}]},{"cells":[{"value":"timezone"},{"value":"America/Los_Angeles (PST -8:00)"}]},{"cells":[{"value":"adminpassword"},{"value":""}]},{"cells":[{"value":"databasetype"},{"value":"REPLACE_DB_TYPE"}]},{"cells":[{"value":"subscription"},{"value":"Professional ($49/seat)"}]},{"cells":[{"value":"billingcycle"},{"value":"Monthly"}]},{"cells":[{"value":"licences"},{"value":"50"}]},{"cells":[{"value":"module"},{"value":"Recruitment"}]}]}}); 
    });

    test('Example #4', async ({ When, And }) => { 
      await When('user clicks on Create new tenant button'); 
      await And('user fills the tenant wizard up to step "5" with the details', {"dataTable":{"rows":[{"cells":[{"value":"tenantname"},{"value":"Test Tenant"}]},{"cells":[{"value":"tenantcode"},{"value":"TT003"}]},{"cells":[{"value":"domainname"},{"value":"testtenant"}]},{"cells":[{"value":"industrytype"},{"value":"Healthcare & Pharma"}]},{"cells":[{"value":"countrytype"},{"value":"India"}]},{"cells":[{"value":"officialmail"},{"value":"officialmail1@gmail.com"}]},{"cells":[{"value":"officialphone"},{"value":"1234567890"}]},{"cells":[{"value":"currencytype"},{"value":"EUR (€)"}]},{"cells":[{"value":"timezone"},{"value":"America/Los_Angeles (PST -8:00)"}]},{"cells":[{"value":"adminpassword"},{"value":"Admin@123!"}]},{"cells":[{"value":"databasetype"},{"value":"REPLACE_DB_TYPE"}]},{"cells":[{"value":"subscription"},{"value":"Professional ($49/seat)"}]},{"cells":[{"value":"billingcycle"},{"value":"Monthly"}]},{"cells":[{"value":"licences"},{"value":"50"}]},{"cells":[{"value":"module"},{"value":"Recruitment"}]}]}}); 
    });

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
  {"pwTestLine":57,"pickleLine":62,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user navigates to Tenant management page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":58,"gherkinStepLine":41,"keywordType":"Action","textWithKeyword":"When user clicks on Create new tenant button","stepMatchArguments":[]},{"pwStepLine":59,"gherkinStepLine":42,"keywordType":"Action","textWithKeyword":"And user fills the tenant wizard up to step \"1\" with the details","stepMatchArguments":[{"group":{"start":40,"value":"\"1\"","children":[{"start":41,"value":"1","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":62,"pickleLine":63,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user navigates to Tenant management page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":63,"gherkinStepLine":41,"keywordType":"Action","textWithKeyword":"When user clicks on Create new tenant button","stepMatchArguments":[]},{"pwStepLine":64,"gherkinStepLine":42,"keywordType":"Action","textWithKeyword":"And user fills the tenant wizard up to step \"2\" with the details","stepMatchArguments":[{"group":{"start":40,"value":"\"2\"","children":[{"start":41,"value":"2","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":67,"pickleLine":64,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user navigates to Tenant management page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":68,"gherkinStepLine":41,"keywordType":"Action","textWithKeyword":"When user clicks on Create new tenant button","stepMatchArguments":[]},{"pwStepLine":69,"gherkinStepLine":42,"keywordType":"Action","textWithKeyword":"And user fills the tenant wizard up to step \"3\" with the details","stepMatchArguments":[{"group":{"start":40,"value":"\"3\"","children":[{"start":41,"value":"3","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":72,"pickleLine":65,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user navigates to Tenant management page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":73,"gherkinStepLine":41,"keywordType":"Action","textWithKeyword":"When user clicks on Create new tenant button","stepMatchArguments":[]},{"pwStepLine":74,"gherkinStepLine":42,"keywordType":"Action","textWithKeyword":"And user fills the tenant wizard up to step \"5\" with the details","stepMatchArguments":[{"group":{"start":40,"value":"\"5\"","children":[{"start":41,"value":"5","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":79,"pickleLine":67,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user navigates to Tenant management page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":80,"gherkinStepLine":68,"keywordType":"Action","textWithKeyword":"When user clicks clicks edit icon eye symbol in the tenant management table","stepMatchArguments":[]},{"pwStepLine":81,"gherkinStepLine":69,"keywordType":"Outcome","textWithKeyword":"Then user validates the tenant details in the edit page with details","stepMatchArguments":[]},{"pwStepLine":82,"gherkinStepLine":70,"keywordType":"Action","textWithKeyword":"When user clicks activate and suspended button","stepMatchArguments":[]},{"pwStepLine":83,"gherkinStepLine":71,"keywordType":"Action","textWithKeyword":"When use clicks delete trash button symbol and clicks ok","stepMatchArguments":[]},{"pwStepLine":84,"gherkinStepLine":72,"keywordType":"Outcome","textWithKeyword":"Then user validates the delete tenant managemnt is permanently deleted fom list","stepMatchArguments":[]}]},
]; // bdd-data-end