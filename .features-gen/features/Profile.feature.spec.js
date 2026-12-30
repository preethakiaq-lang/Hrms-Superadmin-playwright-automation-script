// Generated from: features\Profile.feature
import { test } from "playwright-bdd";

test.describe('HRMS super Admin panel profile management', () => {

  test.beforeEach('Background', async ({ Given, When, page }, testInfo) => { if (testInfo.error) return;
    await Given('user login superadmin page successfully', null, { page }); 
    await When('user navigates to profile page'); 
  });
  
  test('Verify profile page content', async ({ When, Then }) => { 
    await Then('user validates the profile page content'); 
    await When('user clicks the page directories from navigation menu'); 
    await Then('user validates the pagedirectories  page opened'); 
  });

  test('Verify profile page content with updated details', async ({ When, Then }) => { 
    await When('user opens system settings page from profile page'); 
    await Then('user validates the system settings page content'); 
  });

  test.describe('Verify and update Platform Configuration', () => {

    test('Example #1', async ({ When, Then, And }) => { 
      await When('user opens system settings page from profile page'); 
      await Then('user enters the platform name ""'); 
      await And('user enters the platform URL "invalid-url"'); 
      await And('user enters the support email "invalid-email"'); 
      await And('user selects the time zone "UTC"'); 
      await And('user selects the date format "YYYY-MM-DD"'); 
      await And('user selects the default language "English"'); 
      await When('user clicks the Save Platform Settings button'); 
    });

    test('Example #2', async ({ When, Then, And }) => { 
      await When('user opens system settings page from profile page'); 
      await Then('user enters the platform name "Enterprise HRMS Platform"'); 
      await And('user enters the platform URL "https://hrms.hrmstech.com"'); 
      await And('user enters the support email "support@hrmstech.com"'); 
      await And('user selects the time zone "UTC"'); 
      await And('user selects the date format "2026-12-24"'); 
      await And('user selects the default language "English"'); 
      await When('user clicks the Save Platform Settings button'); 
    });

  });

  test.describe('Verify and update SMS Configuration', () => {

    test('Example #1', async ({ When, Then, And }) => { 
      await When('user opens system settings page from profile page'); 
      await When('user selects the SMS tab'); 
      await Then('user selects the SMS provider "Twilio"'); 
      await And('user enters the sender phone number "abc"'); 
      await And('user enters the account SID ""'); 
      await And('user enters the auth token ""'); 
      await And('user changes SMS notifications to "disabled"'); 
      await When('user clicks the Save SMS Settings button'); 
    });

    test('Example #2', async ({ When, Then, And }) => { 
      await When('user opens system settings page from profile page'); 
      await When('user selects the SMS tab'); 
      await Then('user selects the SMS provider "Twilio"'); 
      await And('user enters the sender phone number "9876543456"'); 
      await And('user enters the account SID "TEST_ACCOUNT_SID"'); 
      await And('user enters the auth token "TEST_AUTH_TOKEN"'); 
      await And('user changes SMS notifications to "enabled"'); 
      await When('user clicks the Save SMS Settings button'); 
    });

  });

  test.describe('Verify and update Payment Configuration', () => {

    test('Example #1', async ({ When, Then, And }) => { 
      await When('user opens system settings page from profile page'); 
      await When('user selects the Payment tab'); 
      await Then('user enters the Stripe publishable key ""'); 
      await And('user enters the Stripe secret key ""'); 
      await And('user enters the Razorpay key ID ""'); 
      await And('user enters the Razorpay key secret ""'); 
      await And('user enters the Razorpay webhook secret ""'); 
      await And('user enters the PayPal client ID ""'); 
      await And('user enters the PayPal client secret ""'); 
      await When('user clicks the Save Payment Settings button'); 
    });

    test('Example #2', async ({ When, Then, And }) => { 
      await When('user opens system settings page from profile page'); 
      await When('user selects the Payment tab'); 
      await Then('user enters the Stripe publishable key "pk_test_sample"'); 
      await And('user enters the Stripe secret key "sk_test_sample"'); 
      await And('user enters the Razorpay key ID "rzp_test_sample"'); 
      await And('user enters the Razorpay key secret "TEST_SECRET"'); 
      await And('user enters the Razorpay webhook secret "TEST_WEBHOOK"'); 
      await And('user enters the PayPal client ID "TEST_CLIENT"'); 
      await And('user enters the PayPal client secret "TEST_PAYPAL_SECRET"'); 
      await When('user clicks the Save Payment Settings button'); 
    });

  });

  test.describe('Verify and update Storage Configuration', () => {

    test('Example #1', async ({ When, Then, And }) => { 
      await When('user opens system settings page from profile page'); 
      await When('user selects the Storage tab'); 
      await Then('user selects the storage provider "AWS S3"'); 
      await And('user enters the bucket name ""'); 
      await And('user enters the region ""'); 
      await And('user enters the CDN URL "invalid-url"'); 
      await And('user enters the access key ID ""'); 
      await And('user enters the secret access key ""'); 
      await And('user enters the maximum file size "invalid"'); 
      await And('user enters the allowed file types "invalid"'); 
      await When('user clicks the Save Storage Settings button'); 
    });

    test('Example #2', async ({ When, Then, And }) => { 
      await When('user opens system settings page from profile page'); 
      await When('user selects the Storage tab'); 
      await Then('user selects the storage provider "AWS S3"'); 
      await And('user enters the bucket name "hrmstech-hrms-storage"'); 
      await And('user enters the region "us-east-1"'); 
      await And('user enters the CDN URL "https://cdn.hrmstech.com"'); 
      await And('user enters the access key ID "TEST_ACCESS_KEY"'); 
      await And('user enters the secret access key "TEST_SECRET_KEY"'); 
      await And('user enters the maximum file size "50MB"'); 
      await And('user enters the allowed file types "pdf, doc, docx, xls, xlsx, jpg, png"'); 
      await When('user clicks the Save Storage Settings button'); 
    });

  });

  test('Verify and update System Configuration', async ({ When, Then, And }) => { 
    await When('user opens system settings page from profile page'); 
    await When('user selects the System tab'); 
    await Then('user changes Maintenance Mode to  enable'); 
    await And('user changes Allow New Registrations to enabled'); 
    await And('user changes Public API Access to enabled'); 
    await And('user changes Email Notifications to  enabled'); 
    await And('user changes SMS Notifications to enabled'); 
    await And('user changes Enforce 2FA to enabled'); 
  });

  test.describe('Verify Email configuration system', () => {

    test('Example #1', async ({ When, And }) => { 
      await When('user opens system settings page from profile page'); 
      await When('user selects Email SMTP tab'); 
      await When('user enters SMTP host "smtp.gmail.com"'); 
      await And('user enters SMTP port "587"'); 
      await And('user enters SMTP username "support@hrmstech.com"'); 
      await And('user enters SMTP password "Test@123"'); 
      await And('user enters From Email "noreply@hrmstech.com"'); 
      await And('user enters From Name "HRMS"'); 
      await And('user clicks on Save SMTP Settings button'); 
    });

  });

  test.describe('Verify Payment Branding configuration', () => {

    test('Example #1', async ({ When, And }) => { 
      await When('user opens system settings page from profile page'); 
      await When('user selects Branding tab'); 
      await When('user enters primary color "#2563EB"'); 
      await And('user enters secondary color "#10B981"'); 
      await And('user enters accent color "#F59E0B"'); 
      await And('user enters platform logo URL "https://cdn.hrmstech.com/logo.png"'); 
      await And('user enters favicon URL "https://cdn.hrmstech.com/favicon.ico"'); 
      await And('user enters login banner URL "https://cdn.hrmstech.com/login.banner.jpg"'); 
      await And('user clicks on Save Branding Settings button'); 
    });

  });

  test('verify logout form superadmin functionality', async ({ Given, When, page }) => { 
    await Given('user clicks signout from platform'); 
    await When('user validates superadmin logout successfully', null, { page }); 
  });

});

// == technical section ==

test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('before', { page }));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\Profile.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":11,"pickleLine":7,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to profile page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then user validates the profile page content","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When user clicks the page directories from navigation menu","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then user validates the pagedirectories  page opened","stepMatchArguments":[]}]},
  {"pwTestLine":17,"pickleLine":12,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to profile page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When user opens system settings page from profile page","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then user validates the system settings page content","stepMatchArguments":[]}]},
  {"pwTestLine":24,"pickleLine":30,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to profile page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":25,"gherkinStepLine":18,"keywordType":"Action","textWithKeyword":"When user opens system settings page from profile page","stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":19,"keywordType":"Outcome","textWithKeyword":"Then user enters the platform name \"\"","stepMatchArguments":[{"group":{"start":30,"value":"\"\"","children":[{"start":31,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":27,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"And user enters the platform URL \"invalid-url\"","stepMatchArguments":[{"group":{"start":29,"value":"\"invalid-url\"","children":[{"start":30,"value":"invalid-url","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":28,"gherkinStepLine":21,"keywordType":"Outcome","textWithKeyword":"And user enters the support email \"invalid-email\"","stepMatchArguments":[{"group":{"start":30,"value":"\"invalid-email\"","children":[{"start":31,"value":"invalid-email","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":29,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"And user selects the time zone \"UTC\"","stepMatchArguments":[{"group":{"start":27,"value":"\"UTC\"","children":[{"start":28,"value":"UTC","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":30,"gherkinStepLine":23,"keywordType":"Outcome","textWithKeyword":"And user selects the date format \"YYYY-MM-DD\"","stepMatchArguments":[{"group":{"start":29,"value":"\"YYYY-MM-DD\"","children":[{"start":30,"value":"YYYY-MM-DD","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":31,"gherkinStepLine":24,"keywordType":"Outcome","textWithKeyword":"And user selects the default language \"English\"","stepMatchArguments":[{"group":{"start":34,"value":"\"English\"","children":[{"start":35,"value":"English","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":32,"gherkinStepLine":25,"keywordType":"Action","textWithKeyword":"When user clicks the Save Platform Settings button","stepMatchArguments":[]}]},
  {"pwTestLine":35,"pickleLine":31,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to profile page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":18,"keywordType":"Action","textWithKeyword":"When user opens system settings page from profile page","stepMatchArguments":[]},{"pwStepLine":37,"gherkinStepLine":19,"keywordType":"Outcome","textWithKeyword":"Then user enters the platform name \"Enterprise HRMS Platform\"","stepMatchArguments":[{"group":{"start":30,"value":"\"Enterprise HRMS Platform\"","children":[{"start":31,"value":"Enterprise HRMS Platform","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":38,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"And user enters the platform URL \"https://hrms.hrmstech.com\"","stepMatchArguments":[{"group":{"start":29,"value":"\"https://hrms.hrmstech.com\"","children":[{"start":30,"value":"https://hrms.hrmstech.com","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":39,"gherkinStepLine":21,"keywordType":"Outcome","textWithKeyword":"And user enters the support email \"support@hrmstech.com\"","stepMatchArguments":[{"group":{"start":30,"value":"\"support@hrmstech.com\"","children":[{"start":31,"value":"support@hrmstech.com","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":40,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"And user selects the time zone \"UTC\"","stepMatchArguments":[{"group":{"start":27,"value":"\"UTC\"","children":[{"start":28,"value":"UTC","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":41,"gherkinStepLine":23,"keywordType":"Outcome","textWithKeyword":"And user selects the date format \"2026-12-24\"","stepMatchArguments":[{"group":{"start":29,"value":"\"2026-12-24\"","children":[{"start":30,"value":"2026-12-24","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":42,"gherkinStepLine":24,"keywordType":"Outcome","textWithKeyword":"And user selects the default language \"English\"","stepMatchArguments":[{"group":{"start":34,"value":"\"English\"","children":[{"start":35,"value":"English","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":43,"gherkinStepLine":25,"keywordType":"Action","textWithKeyword":"When user clicks the Save Platform Settings button","stepMatchArguments":[]}]},
  {"pwTestLine":50,"pickleLine":50,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to profile page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":51,"gherkinStepLine":38,"keywordType":"Action","textWithKeyword":"When user opens system settings page from profile page","stepMatchArguments":[]},{"pwStepLine":52,"gherkinStepLine":39,"keywordType":"Action","textWithKeyword":"When user selects the SMS tab","stepMatchArguments":[]},{"pwStepLine":53,"gherkinStepLine":40,"keywordType":"Outcome","textWithKeyword":"Then user selects the SMS provider \"Twilio\"","stepMatchArguments":[{"group":{"start":30,"value":"\"Twilio\"","children":[{"start":31,"value":"Twilio","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":54,"gherkinStepLine":41,"keywordType":"Outcome","textWithKeyword":"And user enters the sender phone number \"abc\"","stepMatchArguments":[{"group":{"start":36,"value":"\"abc\"","children":[{"start":37,"value":"abc","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":55,"gherkinStepLine":42,"keywordType":"Outcome","textWithKeyword":"And user enters the account SID \"\"","stepMatchArguments":[{"group":{"start":28,"value":"\"\"","children":[{"start":29,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":56,"gherkinStepLine":43,"keywordType":"Outcome","textWithKeyword":"And user enters the auth token \"\"","stepMatchArguments":[{"group":{"start":27,"value":"\"\"","children":[{"start":28,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":57,"gherkinStepLine":44,"keywordType":"Outcome","textWithKeyword":"And user changes SMS notifications to \"disabled\"","stepMatchArguments":[{"group":{"start":34,"value":"\"disabled\"","children":[{"start":35,"value":"disabled","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":58,"gherkinStepLine":45,"keywordType":"Action","textWithKeyword":"When user clicks the Save SMS Settings button","stepMatchArguments":[]}]},
  {"pwTestLine":61,"pickleLine":51,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to profile page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":62,"gherkinStepLine":38,"keywordType":"Action","textWithKeyword":"When user opens system settings page from profile page","stepMatchArguments":[]},{"pwStepLine":63,"gherkinStepLine":39,"keywordType":"Action","textWithKeyword":"When user selects the SMS tab","stepMatchArguments":[]},{"pwStepLine":64,"gherkinStepLine":40,"keywordType":"Outcome","textWithKeyword":"Then user selects the SMS provider \"Twilio\"","stepMatchArguments":[{"group":{"start":30,"value":"\"Twilio\"","children":[{"start":31,"value":"Twilio","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":65,"gherkinStepLine":41,"keywordType":"Outcome","textWithKeyword":"And user enters the sender phone number \"9876543456\"","stepMatchArguments":[{"group":{"start":36,"value":"\"9876543456\"","children":[{"start":37,"value":"9876543456","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":66,"gherkinStepLine":42,"keywordType":"Outcome","textWithKeyword":"And user enters the account SID \"TEST_ACCOUNT_SID\"","stepMatchArguments":[{"group":{"start":28,"value":"\"TEST_ACCOUNT_SID\"","children":[{"start":29,"value":"TEST_ACCOUNT_SID","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":67,"gherkinStepLine":43,"keywordType":"Outcome","textWithKeyword":"And user enters the auth token \"TEST_AUTH_TOKEN\"","stepMatchArguments":[{"group":{"start":27,"value":"\"TEST_AUTH_TOKEN\"","children":[{"start":28,"value":"TEST_AUTH_TOKEN","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":68,"gherkinStepLine":44,"keywordType":"Outcome","textWithKeyword":"And user changes SMS notifications to \"enabled\"","stepMatchArguments":[{"group":{"start":34,"value":"\"enabled\"","children":[{"start":35,"value":"enabled","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":69,"gherkinStepLine":45,"keywordType":"Action","textWithKeyword":"When user clicks the Save SMS Settings button","stepMatchArguments":[]}]},
  {"pwTestLine":76,"pickleLine":69,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to profile page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":77,"gherkinStepLine":55,"keywordType":"Action","textWithKeyword":"When user opens system settings page from profile page","stepMatchArguments":[]},{"pwStepLine":78,"gherkinStepLine":56,"keywordType":"Action","textWithKeyword":"When user selects the Payment tab","stepMatchArguments":[]},{"pwStepLine":79,"gherkinStepLine":57,"keywordType":"Outcome","textWithKeyword":"Then user enters the Stripe publishable key \"\"","stepMatchArguments":[{"group":{"start":39,"value":"\"\"","children":[{"start":40,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":80,"gherkinStepLine":58,"keywordType":"Outcome","textWithKeyword":"And user enters the Stripe secret key \"\"","stepMatchArguments":[{"group":{"start":34,"value":"\"\"","children":[{"start":35,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":81,"gherkinStepLine":59,"keywordType":"Outcome","textWithKeyword":"And user enters the Razorpay key ID \"\"","stepMatchArguments":[{"group":{"start":32,"value":"\"\"","children":[{"start":33,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":82,"gherkinStepLine":60,"keywordType":"Outcome","textWithKeyword":"And user enters the Razorpay key secret \"\"","stepMatchArguments":[{"group":{"start":36,"value":"\"\"","children":[{"start":37,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":83,"gherkinStepLine":61,"keywordType":"Outcome","textWithKeyword":"And user enters the Razorpay webhook secret \"\"","stepMatchArguments":[{"group":{"start":40,"value":"\"\"","children":[{"start":41,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":84,"gherkinStepLine":62,"keywordType":"Outcome","textWithKeyword":"And user enters the PayPal client ID \"\"","stepMatchArguments":[{"group":{"start":33,"value":"\"\"","children":[{"start":34,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":85,"gherkinStepLine":63,"keywordType":"Outcome","textWithKeyword":"And user enters the PayPal client secret \"\"","stepMatchArguments":[{"group":{"start":37,"value":"\"\"","children":[{"start":38,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":86,"gherkinStepLine":64,"keywordType":"Action","textWithKeyword":"When user clicks the Save Payment Settings button","stepMatchArguments":[]}]},
  {"pwTestLine":89,"pickleLine":70,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to profile page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":90,"gherkinStepLine":55,"keywordType":"Action","textWithKeyword":"When user opens system settings page from profile page","stepMatchArguments":[]},{"pwStepLine":91,"gherkinStepLine":56,"keywordType":"Action","textWithKeyword":"When user selects the Payment tab","stepMatchArguments":[]},{"pwStepLine":92,"gherkinStepLine":57,"keywordType":"Outcome","textWithKeyword":"Then user enters the Stripe publishable key \"pk_test_sample\"","stepMatchArguments":[{"group":{"start":39,"value":"\"pk_test_sample\"","children":[{"start":40,"value":"pk_test_sample","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":93,"gherkinStepLine":58,"keywordType":"Outcome","textWithKeyword":"And user enters the Stripe secret key \"sk_test_sample\"","stepMatchArguments":[{"group":{"start":34,"value":"\"sk_test_sample\"","children":[{"start":35,"value":"sk_test_sample","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":94,"gherkinStepLine":59,"keywordType":"Outcome","textWithKeyword":"And user enters the Razorpay key ID \"rzp_test_sample\"","stepMatchArguments":[{"group":{"start":32,"value":"\"rzp_test_sample\"","children":[{"start":33,"value":"rzp_test_sample","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":95,"gherkinStepLine":60,"keywordType":"Outcome","textWithKeyword":"And user enters the Razorpay key secret \"TEST_SECRET\"","stepMatchArguments":[{"group":{"start":36,"value":"\"TEST_SECRET\"","children":[{"start":37,"value":"TEST_SECRET","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":96,"gherkinStepLine":61,"keywordType":"Outcome","textWithKeyword":"And user enters the Razorpay webhook secret \"TEST_WEBHOOK\"","stepMatchArguments":[{"group":{"start":40,"value":"\"TEST_WEBHOOK\"","children":[{"start":41,"value":"TEST_WEBHOOK","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":97,"gherkinStepLine":62,"keywordType":"Outcome","textWithKeyword":"And user enters the PayPal client ID \"TEST_CLIENT\"","stepMatchArguments":[{"group":{"start":33,"value":"\"TEST_CLIENT\"","children":[{"start":34,"value":"TEST_CLIENT","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":98,"gherkinStepLine":63,"keywordType":"Outcome","textWithKeyword":"And user enters the PayPal client secret \"TEST_PAYPAL_SECRET\"","stepMatchArguments":[{"group":{"start":37,"value":"\"TEST_PAYPAL_SECRET\"","children":[{"start":38,"value":"TEST_PAYPAL_SECRET","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":99,"gherkinStepLine":64,"keywordType":"Action","textWithKeyword":"When user clicks the Save Payment Settings button","stepMatchArguments":[]}]},
  {"pwTestLine":106,"pickleLine":92,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to profile page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":107,"gherkinStepLine":77,"keywordType":"Action","textWithKeyword":"When user opens system settings page from profile page","stepMatchArguments":[]},{"pwStepLine":108,"gherkinStepLine":78,"keywordType":"Action","textWithKeyword":"When user selects the Storage tab","stepMatchArguments":[]},{"pwStepLine":109,"gherkinStepLine":79,"keywordType":"Outcome","textWithKeyword":"Then user selects the storage provider \"AWS S3\"","stepMatchArguments":[{"group":{"start":34,"value":"\"AWS S3\"","children":[{"start":35,"value":"AWS S3","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":110,"gherkinStepLine":80,"keywordType":"Outcome","textWithKeyword":"And user enters the bucket name \"\"","stepMatchArguments":[{"group":{"start":28,"value":"\"\"","children":[{"start":29,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":111,"gherkinStepLine":81,"keywordType":"Outcome","textWithKeyword":"And user enters the region \"\"","stepMatchArguments":[{"group":{"start":23,"value":"\"\"","children":[{"start":24,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":112,"gherkinStepLine":82,"keywordType":"Outcome","textWithKeyword":"And user enters the CDN URL \"invalid-url\"","stepMatchArguments":[{"group":{"start":24,"value":"\"invalid-url\"","children":[{"start":25,"value":"invalid-url","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":113,"gherkinStepLine":83,"keywordType":"Outcome","textWithKeyword":"And user enters the access key ID \"\"","stepMatchArguments":[{"group":{"start":30,"value":"\"\"","children":[{"start":31,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":114,"gherkinStepLine":84,"keywordType":"Outcome","textWithKeyword":"And user enters the secret access key \"\"","stepMatchArguments":[{"group":{"start":34,"value":"\"\"","children":[{"start":35,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":115,"gherkinStepLine":85,"keywordType":"Outcome","textWithKeyword":"And user enters the maximum file size \"invalid\"","stepMatchArguments":[{"group":{"start":34,"value":"\"invalid\"","children":[{"start":35,"value":"invalid","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":116,"gherkinStepLine":86,"keywordType":"Outcome","textWithKeyword":"And user enters the allowed file types \"invalid\"","stepMatchArguments":[{"group":{"start":35,"value":"\"invalid\"","children":[{"start":36,"value":"invalid","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":117,"gherkinStepLine":87,"keywordType":"Action","textWithKeyword":"When user clicks the Save Storage Settings button","stepMatchArguments":[]}]},
  {"pwTestLine":120,"pickleLine":93,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to profile page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":121,"gherkinStepLine":77,"keywordType":"Action","textWithKeyword":"When user opens system settings page from profile page","stepMatchArguments":[]},{"pwStepLine":122,"gherkinStepLine":78,"keywordType":"Action","textWithKeyword":"When user selects the Storage tab","stepMatchArguments":[]},{"pwStepLine":123,"gherkinStepLine":79,"keywordType":"Outcome","textWithKeyword":"Then user selects the storage provider \"AWS S3\"","stepMatchArguments":[{"group":{"start":34,"value":"\"AWS S3\"","children":[{"start":35,"value":"AWS S3","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":124,"gherkinStepLine":80,"keywordType":"Outcome","textWithKeyword":"And user enters the bucket name \"hrmstech-hrms-storage\"","stepMatchArguments":[{"group":{"start":28,"value":"\"hrmstech-hrms-storage\"","children":[{"start":29,"value":"hrmstech-hrms-storage","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":125,"gherkinStepLine":81,"keywordType":"Outcome","textWithKeyword":"And user enters the region \"us-east-1\"","stepMatchArguments":[{"group":{"start":23,"value":"\"us-east-1\"","children":[{"start":24,"value":"us-east-1","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":126,"gherkinStepLine":82,"keywordType":"Outcome","textWithKeyword":"And user enters the CDN URL \"https://cdn.hrmstech.com\"","stepMatchArguments":[{"group":{"start":24,"value":"\"https://cdn.hrmstech.com\"","children":[{"start":25,"value":"https://cdn.hrmstech.com","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":127,"gherkinStepLine":83,"keywordType":"Outcome","textWithKeyword":"And user enters the access key ID \"TEST_ACCESS_KEY\"","stepMatchArguments":[{"group":{"start":30,"value":"\"TEST_ACCESS_KEY\"","children":[{"start":31,"value":"TEST_ACCESS_KEY","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":128,"gherkinStepLine":84,"keywordType":"Outcome","textWithKeyword":"And user enters the secret access key \"TEST_SECRET_KEY\"","stepMatchArguments":[{"group":{"start":34,"value":"\"TEST_SECRET_KEY\"","children":[{"start":35,"value":"TEST_SECRET_KEY","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":129,"gherkinStepLine":85,"keywordType":"Outcome","textWithKeyword":"And user enters the maximum file size \"50MB\"","stepMatchArguments":[{"group":{"start":34,"value":"\"50MB\"","children":[{"start":35,"value":"50MB","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":130,"gherkinStepLine":86,"keywordType":"Outcome","textWithKeyword":"And user enters the allowed file types \"pdf, doc, docx, xls, xlsx, jpg, png\"","stepMatchArguments":[{"group":{"start":35,"value":"\"pdf, doc, docx, xls, xlsx, jpg, png\"","children":[{"start":36,"value":"pdf, doc, docx, xls, xlsx, jpg, png","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":131,"gherkinStepLine":87,"keywordType":"Action","textWithKeyword":"When user clicks the Save Storage Settings button","stepMatchArguments":[]}]},
  {"pwTestLine":136,"pickleLine":96,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to profile page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":137,"gherkinStepLine":97,"keywordType":"Action","textWithKeyword":"When user opens system settings page from profile page","stepMatchArguments":[]},{"pwStepLine":138,"gherkinStepLine":98,"keywordType":"Action","textWithKeyword":"When user selects the System tab","stepMatchArguments":[]},{"pwStepLine":139,"gherkinStepLine":99,"keywordType":"Outcome","textWithKeyword":"Then user changes Maintenance Mode to  enable","stepMatchArguments":[]},{"pwStepLine":140,"gherkinStepLine":100,"keywordType":"Outcome","textWithKeyword":"And user changes Allow New Registrations to enabled","stepMatchArguments":[]},{"pwStepLine":141,"gherkinStepLine":101,"keywordType":"Outcome","textWithKeyword":"And user changes Public API Access to enabled","stepMatchArguments":[]},{"pwStepLine":142,"gherkinStepLine":102,"keywordType":"Outcome","textWithKeyword":"And user changes Email Notifications to  enabled","stepMatchArguments":[]},{"pwStepLine":143,"gherkinStepLine":103,"keywordType":"Outcome","textWithKeyword":"And user changes SMS Notifications to enabled","stepMatchArguments":[]},{"pwStepLine":144,"gherkinStepLine":104,"keywordType":"Outcome","textWithKeyword":"And user changes Enforce 2FA to enabled","stepMatchArguments":[]}]},
  {"pwTestLine":149,"pickleLine":119,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to profile page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":150,"gherkinStepLine":107,"keywordType":"Action","textWithKeyword":"When user opens system settings page from profile page","stepMatchArguments":[]},{"pwStepLine":151,"gherkinStepLine":108,"keywordType":"Action","textWithKeyword":"When user selects Email SMTP tab","stepMatchArguments":[]},{"pwStepLine":152,"gherkinStepLine":109,"keywordType":"Action","textWithKeyword":"When user enters SMTP host \"smtp.gmail.com\"","stepMatchArguments":[{"group":{"start":22,"value":"\"smtp.gmail.com\"","children":[{"start":23,"value":"smtp.gmail.com","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":153,"gherkinStepLine":110,"keywordType":"Action","textWithKeyword":"And user enters SMTP port \"587\"","stepMatchArguments":[{"group":{"start":22,"value":"\"587\"","children":[{"start":23,"value":"587","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":154,"gherkinStepLine":111,"keywordType":"Action","textWithKeyword":"And user enters SMTP username \"support@hrmstech.com\"","stepMatchArguments":[{"group":{"start":26,"value":"\"support@hrmstech.com\"","children":[{"start":27,"value":"support@hrmstech.com","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":155,"gherkinStepLine":112,"keywordType":"Action","textWithKeyword":"And user enters SMTP password \"Test@123\"","stepMatchArguments":[{"group":{"start":26,"value":"\"Test@123\"","children":[{"start":27,"value":"Test@123","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":156,"gherkinStepLine":113,"keywordType":"Action","textWithKeyword":"And user enters From Email \"noreply@hrmstech.com\"","stepMatchArguments":[{"group":{"start":23,"value":"\"noreply@hrmstech.com\"","children":[{"start":24,"value":"noreply@hrmstech.com","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":157,"gherkinStepLine":114,"keywordType":"Action","textWithKeyword":"And user enters From Name \"HRMS\"","stepMatchArguments":[{"group":{"start":22,"value":"\"HRMS\"","children":[{"start":23,"value":"HRMS","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":158,"gherkinStepLine":115,"keywordType":"Action","textWithKeyword":"And user clicks on Save SMTP Settings button","stepMatchArguments":[]}]},
  {"pwTestLine":165,"pickleLine":134,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to profile page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":166,"gherkinStepLine":122,"keywordType":"Action","textWithKeyword":"When user opens system settings page from profile page","stepMatchArguments":[]},{"pwStepLine":167,"gherkinStepLine":123,"keywordType":"Action","textWithKeyword":"When user selects Branding tab","stepMatchArguments":[]},{"pwStepLine":168,"gherkinStepLine":124,"keywordType":"Action","textWithKeyword":"When user enters primary color \"#2563EB\"","stepMatchArguments":[{"group":{"start":26,"value":"\"#2563EB\"","children":[{"start":27,"value":"#2563EB","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":169,"gherkinStepLine":125,"keywordType":"Action","textWithKeyword":"And user enters secondary color \"#10B981\"","stepMatchArguments":[{"group":{"start":28,"value":"\"#10B981\"","children":[{"start":29,"value":"#10B981","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":170,"gherkinStepLine":126,"keywordType":"Action","textWithKeyword":"And user enters accent color \"#F59E0B\"","stepMatchArguments":[{"group":{"start":25,"value":"\"#F59E0B\"","children":[{"start":26,"value":"#F59E0B","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":171,"gherkinStepLine":127,"keywordType":"Action","textWithKeyword":"And user enters platform logo URL \"https://cdn.hrmstech.com/logo.png\"","stepMatchArguments":[{"group":{"start":30,"value":"\"https://cdn.hrmstech.com/logo.png\"","children":[{"start":31,"value":"https://cdn.hrmstech.com/logo.png","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":172,"gherkinStepLine":128,"keywordType":"Action","textWithKeyword":"And user enters favicon URL \"https://cdn.hrmstech.com/favicon.ico\"","stepMatchArguments":[{"group":{"start":24,"value":"\"https://cdn.hrmstech.com/favicon.ico\"","children":[{"start":25,"value":"https://cdn.hrmstech.com/favicon.ico","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":173,"gherkinStepLine":129,"keywordType":"Action","textWithKeyword":"And user enters login banner URL \"https://cdn.hrmstech.com/login.banner.jpg\"","stepMatchArguments":[{"group":{"start":29,"value":"\"https://cdn.hrmstech.com/login.banner.jpg\"","children":[{"start":30,"value":"https://cdn.hrmstech.com/login.banner.jpg","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":174,"gherkinStepLine":130,"keywordType":"Action","textWithKeyword":"And user clicks on Save Branding Settings button","stepMatchArguments":[]}]},
  {"pwTestLine":179,"pickleLine":136,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user login superadmin page successfully","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user navigates to profile page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":180,"gherkinStepLine":137,"keywordType":"Context","textWithKeyword":"Given user clicks signout from platform","stepMatchArguments":[]},{"pwStepLine":181,"gherkinStepLine":138,"keywordType":"Action","textWithKeyword":"When user validates superadmin logout successfully","stepMatchArguments":[]}]},
]; // bdd-data-end