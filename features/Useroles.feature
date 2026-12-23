Feature:HRMS super Admin panel userandroles management

Background:
   Given user login superadmin page successfully

Scenario Outline: Verify user and roles management page content
    Given user navigates to user and roles management page
    When user selects the user directories from navigation menu
    Then user validates the user and roles management page content
    When user validates the summary cards details in user management page menu
    When user selects the add to platformuser button
    When user enters the emailAddress in the emailfield "<EmailAddress>"
    When user enters the initialpassword in the field  "<initialpassword>"
    When user  enters the phonenumber in the field  "<phonenumber>"
    Then user validates with platform  created  with status  "<status>"
   
    Examples:
    |EmailAddress|initialpassword|phonenumber|status|
    |            |                |           | failure     |
    | adcfbgg    |                |           |    failure   |
    | company@gmail.com| 123456789 | 8610966452 |  success |
     


    
