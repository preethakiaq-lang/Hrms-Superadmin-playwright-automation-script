Feature:HRMS super Admin panel

    Scenario Outline: HRMS super Admin login functionality
        Given User is on  super admin login page
        When User enters super admin Email id "<Emailid>"
        When user enters super admin password "<Password>"
        And  user clicks Remember session 
        Then user validates the login functionality "<status>"

        Examples:
        |Emailid            |Password|status|
       # |                   |SuperAdmin@123!|failure| 
       # |superadmin@hrms.com|               |  failure |  
        |super@hrms.com     |SuperAdmin@123!   |failure|
        |superadmin@hrms.com|   super@123  |failure| 
        |superadmin@hrms.com |SuperAdmin@123!|Success|        

