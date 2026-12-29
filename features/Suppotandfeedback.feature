Feature:HRMS super Admin panel supportanadfeedback 

Background:
   Given user login superadmin page successfully
   When user navigates to supportandfeedback page

   Scenario: Verify support and feedback page content
    Then user validates the support and feedback page content
    When user validates the summary cards details in support and feedback page menu
    When user clicks log support button
    Then user validates the log support page content

     Scenario Outline: Creating new support ticket
    When user clicks the Log Support Ticket button
    Then user enters the organization name "<organizationname>"
    When user enters the subject "<subject>"
    And user selects the category "<category>"
    And user selects the priority "<priority>"
    And user validates the support ticket creation message "<ticketcreationstatus>"

    Examples:
      | organizationname | subject                    | category        | priority | ticketcreationstatus |
      |                  |                            | General Support | Medium   | failure              |
      | Test Organization| Database connection issue | General Support | Medium   | success              |



  Scenario: Verify created support ticket reflected in the list
    When user clicks the Log Support Ticket button
    Then user enters the organization name "Test Organization"
    When user enters the subject "Database connection issue"
    And user selects the category "General Support"
    And user selects the priority "Medium"
    And user validates the support ticket creation message "success"
    Then user validates created support ticket reflected in the list
    
    Scenario:verify search support ticket
    When user clicks the Log Support Ticket button
    Then user enters the organization name "Test Organisation"
    When user enters the subject "Database connection issue"
    And user selects the category "General Support"
    And user selects the priority "Medium"
    And user validates the support ticket creation message "success"
    When user search the support in search box "<searchbox>"
    Then user validates the searched support  details "<searchbox>" in the table "<searchnotification>"

Examples:
    |searchbox|searchnotification|
    |          |failure|
    |Test Organisation|success|

  Scenario: Verify Total Support Tickets count with page content
    When user clicks the Log Support Ticket button
    Then user enters the organization name "Test Organization"
    When user enters the subject "Database connection issue"
    And user selects the category "General Support"
    And user selects the priority "Medium"
    And user validates the support ticket creation message "success"
    Then user validates Total Support Tickets count with page content


  Scenario: Verify Open Escalations count with page content
    When user clicks the Log Support Ticket button
    Then user enters the organization name "Test Organization"
    When user enters the subject "Database connection issue"
    And user selects the category "General Support"
    And user selects the priority "High"
    And user validates the support ticket creation message "success"
    Then user validates Open Escalations count with page content

  Scenario: Verify Resolved Cases count with page content
    Then user validates Resolved Cases count with page content
    