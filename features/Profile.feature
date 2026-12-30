Feature:HRMS super Admin panel profile management

Background:
   Given user login superadmin page successfully
   When user navigates to profile page
   
   Scenario: Verify profile page content
    Then user validates the profile page content
    When user clicks the page directories from navigation menu
    Then user validates the pagedirectories  page opened
    
    Scenario Outline: Verify profile page content with updated details
   When user opens system settings page from profile page
   Then user validates the system settings page content
   
    
  Scenario Outline: Verify and update Platform Configuration
   When user opens system settings page from profile page
    Then user enters the platform name "<platformname>"
    And user enters the platform URL "<platformurl>"
    And user enters the support email "<supportemail>"
    And user selects the time zone "<timezone>"
    And user selects the date format "<dateformat>"
    And user selects the default language "<language>"
    When user clicks the Save Platform Settings button
   # Then user validates platform settings "<status>"

    Examples:
      | platformname | platformurl | supportemail | timezone | dateformat | language | status |
      |              | invalid-url | invalid-email | UTC | YYYY-MM-DD | English | failure |
      | Enterprise HRMS Platform | https://hrms.hrmstech.com | support@hrmstech.com | UTC | 2026-12-24| English | success |


 

 
  Scenario Outline: Verify and update SMS Configuration
   When user opens system settings page from profile page
    When user selects the SMS tab
    Then user selects the SMS provider "<provider>"
    And user enters the sender phone number "<phonenumber>"
    And user enters the account SID "<accountsid>"
    And user enters the auth token "<authtoken>"
    And user changes SMS notifications to "<toggle>"
    When user clicks the Save SMS Settings button
   # Then user validates SMS settings "<status>"

    Examples:
      | provider | phonenumber | accountsid | authtoken | toggle | status |
      | Twilio | abc |  |  | disabled | failure |
      | Twilio | 9876543456 | TEST_ACCOUNT_SID | TEST_AUTH_TOKEN | enabled | success |


  Scenario Outline: Verify and update Payment Configuration
   When user opens system settings page from profile page
    When user selects the Payment tab
    Then user enters the Stripe publishable key "<publishablekey>"
    And user enters the Stripe secret key "<stripekey>"
    And user enters the Razorpay key ID "<razorpaykey>"
    And user enters the Razorpay key secret "<razorpaysecret>"
    And user enters the Razorpay webhook secret "<webhooksecret>"
    And user enters the PayPal client ID "<paypalclientid>"
    And user enters the PayPal client secret "<paypalsecret>"
    When user clicks the Save Payment Settings button
   # Then user validates payment settings "<status>"

    Examples:
      | publishablekey | stripekey | razorpaykey | razorpaysecret | webhooksecret | paypalclientid | paypalsecret | status |
      |                |           |             |               |               |                |              | failure |
      | pk_test_sample | sk_test_sample | rzp_test_sample | TEST_SECRET | TEST_WEBHOOK | TEST_CLIENT | TEST_PAYPAL_SECRET | success |


  


  Scenario Outline: Verify and update Storage Configuration
   When user opens system settings page from profile page
    When user selects the Storage tab
    Then user selects the storage provider "<provider>"
    And user enters the bucket name "<bucketname>"
    And user enters the region "<region>"
    And user enters the CDN URL "<cdnurl>"
    And user enters the access key ID "<accesskeyid>"
    And user enters the secret access key "<secretaccesskey>"
    And user enters the maximum file size "<maxfilesize>"
    And user enters the allowed file types "<filetypes>"
    When user clicks the Save Storage Settings button
    #Then user validates storage settings "<status>"

    Examples:
      | provider | bucketname | region | cdnurl | accesskeyid | secretaccesskey | maxfilesize | filetypes | status |
      | AWS S3 |  |  | invalid-url |  |  | invalid | invalid | failure |
      | AWS S3 | hrmstech-hrms-storage | us-east-1 | https://cdn.hrmstech.com | TEST_ACCESS_KEY | TEST_SECRET_KEY | 50MB | pdf, doc, docx, xls, xlsx, jpg, png | success |


  Scenario Outline: Verify and update System Configuration
   When user opens system settings page from profile page
    When user selects the System tab
    Then user changes Maintenance Mode to  enable
    And user changes Allow New Registrations to enabled
    And user changes Public API Access to enabled
    And user changes Email Notifications to  enabled
    And user changes SMS Notifications to enabled
    And user changes Enforce 2FA to enabled

Scenario Outline: Verify Email configuration system
When user opens system settings page from profile page
    When user selects Email SMTP tab
    When user enters SMTP host "<host>"
    And user enters SMTP port "<port>"
    And user enters SMTP username "<username>"
    And user enters SMTP password "<password>"
    And user enters From Email "<fromEmail>"
    And user enters From Name "<fromName>"
    And user clicks on Save SMTP Settings button

    Examples:
      | host           | port | username             | password     | fromEmail              | fromName    | 
      | smtp.gmail.com | 587  | support@hrmstech.com | Test@123     | noreply@hrmstech.com   | HRMS        |      
      
Scenario Outline: Verify Payment Branding configuration
   When user opens system settings page from profile page
    When user selects Branding tab
    When user enters primary color "<primaryColor>"
    And user enters secondary color "<secondaryColor>"
    And user enters accent color "<accentColor>"
    And user enters platform logo URL "<logoURL>"
    And user enters favicon URL "<faviconURL>"
    And user enters login banner URL "<bannerURL>"
    And user clicks on Save Branding Settings button

    Examples:
      | primaryColor | secondaryColor | accentColor | logoURL                         | faviconURL                         | bannerURL                              |
      |#2563EB      |#10B981        |#F59E0B     | https://cdn.hrmstech.com/logo.png | https://cdn.hrmstech.com/favicon.ico | https://cdn.hrmstech.com/login.banner.jpg |
     
Scenario:verify logout form superadmin functionality
Given user clicks signout from platform
When user validates superadmin logout successfully
