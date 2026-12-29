Feature:HRMS super Admin panel userandroles management

Background:
   Given user login superadmin page successfully
   Given user navigates to user and roles management page
   

Scenario Outline: Verify roles management page contentent
    When user selects the user directories from navigation menu
    Then user validates the user and roles management page content
    When user validates the summary cards details in user management page menu
    When user selects the add to platformuser button
    When user enters the emailAddress in the emailfield "<EmailAddress>"
    When user enters the initialpassword in the field  "<initialpassword>"
    When user  enters the phonenumber in the field  "<phonenumber>"
    Then user validates with platform  created  with status  "<status>"
   
    Examples:
    |EmailAddress|initialpassword|phonenumber|roles|status|
    |            |                |           |     | failure     |
    |            |                | adcfbgg           |     |    failure   |
    | company1@gmail.com| 123456789 | 8610966452 | User |  success |


    Scenario Outline: Verify role management and permission directories
    When user selects the user directories from navigation menu
    When user selects the rolemanagement tab menu
    When user clicks create new role button
    Then user enters the rolename "<rolename>"
    When user enters the description "<description>"
    When user selects the attachment checkbox 
    Then user validates with platform  created    "<status>"

    Examples:
    |rolename|description|status|
      |        |           |failure|
   |Test Role|This is a test role description|success|

    
Scenario: Verify userrole permission directories
    When user selects the user directories from navigation menu
    When user clicks the permissionmanagement tab menu
    Then user validates the permissionmanagement page content



    
   
    
     
