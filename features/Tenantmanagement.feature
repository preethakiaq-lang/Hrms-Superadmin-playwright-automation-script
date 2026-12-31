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
    



Scenario Outline: Add new tenant in tenantmanagment
    When user clicks on Create new tenant button
    And user fills the tenant wizard up to step "<laststep>" with the details
      | tenantname    | <tenantname>    |
      | tenantcode    | <tenantcode>    |
      | domainname    | <domainname>    |
      | industrytype  | <industrytype>  |
      | countrytype   | <countrytype>   |
      | officialmail  | <officialmail>  |
      | officialphone | <officialphone> |
      | currencytype  | <currencytype>  |
      | timezone      | <timezone>      |
      | adminpassword | <adminpassword> |
      | databasetype  | REPLACE_DB_TYPE       |
      | subscription  | Professional ($49/seat) |
      | billingcycle  | Monthly               |
      | licences      | 50                    |
      | module        | Recruitment           |
    #Then user validates step "<laststep>" result is "<result>"

    Examples:
        | laststep | tenantname  | tenantcode | domainname | industrytype          | countrytype   | officialmail            | officialphone | currencytype | timezone                         | adminpassword | result  |
       | 1        |             | csdvds     | domain     | Technology & Software | United States |                         |               |              |                                  |               | failure |
       | 2        | Test Tenant | TT003      | testtenant | Healthcare & Pharma   | India         |                         | 1234567890    | USD ($)      | UTC (Coordinated Universal Time) |               | failure |
       | 3        | Test Tenant | TT003      | testtenant | Healthcare & Pharma   | India         | officialmail1@gmail.com | 1234567890    | EUR (€)      | America/Los_Angeles (PST -8:00)  |               | failure |
       | 5        | Test Tenant | TT003      | testtenant | Healthcare & Pharma   | India         | officialmail1@gmail.com | 1234567890    | EUR (€)      | America/Los_Angeles (PST -8:00)  | Admin@123!    | success |

      Scenario Outline: Verify Tenant management  list details
    When user clicks clicks edit icon eye symbol in the tenant management table
    Then user validates the tenant details in the edit page with details
    When user clicks activate and suspended button 
    When use clicks delete trash button symbol and clicks ok
    Then user validates the delete tenant managemnt is permanently deleted fom list