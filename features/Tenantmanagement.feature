Feature:HRMS super Admin panel Tenant management

Background:
   Given user login superadmin page successfully
   Given user navigates to Tenant management page

   Scenario: Verify Tenant management page content
    Then user validates the Tenant management page content
    When user should see Tenant management table with all columns
    Then user validates summary cards count with table count
    
   
   Scenario Outline: verify Tenant management table content
   Then user validates the searched tenant details in the table "<searchtenant>"
   When user selects dropdown to filter the  "<tenantstatus>"
   Then user validates the dropdown  "<Alldbstrategies>"
   
   Examples:
    |searchtenant|tenantstatus|Alldbstrategies|
    |Test Tenant|Active|All DB Strategies|

    Scenario Outline: Creating new tenant management
    When user clicks on Create new tenant button
    Then user enters the tenant details "<tenantname>" 
    When user enters the tenant code "<tenantcode>"
    Then user enters the tenant domain "<domainname>"
   # When user selects the industrytype "<industrytype>"
    #Then user selects the countrytype "<countrytype>"
    Then user selects the next step button and validates the tenant creation success message "<tenantcreationstatus>"

    Examples:
    |tenantname|tenantcode|domainname|industrytype|countrytype|tenantcreationstatus|
    |           |     csdvds  |   domain     | Technology & Software           | United States        |failure|
    |  cliq     |     |   testtenant.com     | Finance & Banking            | Canada       |failure|
    |Test Tenant|TT003|testtenant.com|Healthcare & Pharma|India|success|
    

    Scenario Outline: Verify Tenant management  second nextstep content
    When user clicks on Create new tenant button
    Then user enters the officialmail "<officialmail>" 
    When user enters the officialphone "<officialphone>"
    Then user selecyts the currencytype "<currencytype>"
    Then user selects the timezone "<timezone>"
    When user selects the next step button and validates the second step content "<secondstepcontent>"

    Examples:
    |officialmail|officialphone|currencytype|timezone|secondstepcontent|
    |       |  1234567890  |   USD ($)  |    UTC (Coordinated Universal Time)       |failure| 
    |          |  1234567890  | USD ($)  | Asia/Kolkata (IST +5:30)        |failure|
    |officialmail1@gmail.com|1234567890|EUR (€) |America/Los_Angeles (PST -8:00)|success|


    Scenario Outline: Verify Tenant management  third nextstep content
    When user clicks on Create new tenant button
    When user  checks mailid field is  disabled
    Then user enters the adminpassword "<adminpassword>"
    When user selects  the next step button and validates the third step content "<thirdstepcontent>"

    Examples:
    |adminpassword|thirdstepcontent|
    |           |failure|
    |Admin@123!|success|


Scenario Outline: Verify Tenant management  fourth nextstep content
    When user clicks on Create new tenant button
    When user selects the database type in subscription plan
    Then user selects the subscriptiondb  in subscription plan
    When user selects the billing cycle  in subscription plan
    When user enters the employeelicense number in subscription plan
    When user selects the modules and features in subsciption plan
    Then user clicks the povision tenant button and validates tenant created successfully

Scenario Outline: Verify Tenant management  list details
    When user clicks clicks edit icon eye symbol in the tenant management table
    Then user validates the tenant details in the edit page with details
    When user clicks activate and suspended button 
    When use clicks delete trash button symbol and clicks ok
    Then user validates the delete tenant managemnt is permanently deleted fom list

