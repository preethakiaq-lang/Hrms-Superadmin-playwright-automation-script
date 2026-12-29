Feature:HRMS super Admin panel Notification module

Background:
   Given user login superadmin page successfully
   When user navigates to Notification page

   Scenario: Verify Notification page content
    Then user validates the Notification page content
    When user should see Notification table with all columns
   When user clicks the New template button and validates the New template page content

   Scenario Outline: Creating new notification template
      When user clicks the New template button and validates the New template page content
    Then user enters the templatename "<templatename>" 
    When user enters the category "<category>"
    When user enters the Emailsubject "<emailsubject>"
    When user enters the messagecontent "<messagecontent>"
    Then user enters the Dynamicvariables "<Dynamicvariables>"
    Then user selects the next step button and validates the notification creation success message "<notificationcreationstatus>"

    Examples:
    |templatename|category|emailsubject|messagecontent|Dynamicvariables|notificationcreationstatus|
    |           |Test Category|             |               |                  |failure|
    |Test Template|Test Category|Test Subject|Test Message|{variable1}, {variable2}|success|
 Scenario: verify notification template cfreation
 Then user validates created notification template reflected in the list
When user search the template name in search box "<searchbox>"
Then user validates the searched notification template details "<searchbox>" in the table "<searchnotification>"

Examples:
    |searchbox|searchnotification|
    |          |failure|
    |Welcome|success|

Scenario: Verify notification template edit option
When user clicks edit button and validates the notification edit page content
Then user enters the templatename "<templatename>" 
When user enters the category "<category>"
When user enters the Emailsubject "<emailsubject>"
When user enters the messagecontent "<messagecontent>"
Then user enters the Dynamicvariables "<Dynamicvariables>"
Then user selects the next step button and validates the notification updated success message "<notificationupdatestatus>"

Examples:
    |templatename|category|emailsubject|messagecontent|Dynamicvariables|notificationupdatestatus|
    |           |Test Category|             |               |                  |failure|
    |Test Template Updated|Test Category Updated|Test Subject Updated|Test Message Updated|{variable1}, {variable2}|success|

    Scenario: Verify notification template delete option
    When user clicks delete button and validates the notification delete confirmation message
    When user clicks on the confirm delete button and validates the notification deleted confirmation message


   