Feature:HRMS super Admin panel userandroles management

Background:
   Given user login superadmin page successfully

   Scenario Outline:verify subscription page content
    When user navigates to subscription page
    Then user validates the subscription page content
    When user clicks the refresh button and validates the subscription page content
    When use clicks New subscription button and validates the subscription creation page content
    When user enters the subscription plancode "<plancode>"
    When user enters the Displayname "<Displayname>"
    When user enters the monthly price "<monthlyprice>"
    When user enters the currency "<currency>"
     When user enters the Descriptionname "<Descriptionname>"
    When user enters the subscription status "<subscriptionstatus>"
    Then user validates the subscription created with status "<status>"
    
   
Examples:
    |plancode|Displayname|monthlyprice|currency|Descriptionname|subscriptionstatus|status|
    |        |           |            |        |               |                  |failure|
    |Plan001 |Test Plan  |  100       | USD    |This is a test plan description|Active|success|

    Scenario Outline:verify subscription page content edit option
    Given user clicks edit button and validates the subscription edit page content
    When user enters the subscription plancode "<plancode>"
    When user enters the Displayname "<Displayname>"
    When user enters the monthly price "<monthlyprice>"
    When user enters the currency "<currency>"
     When user enters the Descriptionname "<Descriptionname>"
    When user enters the subscription status "<subscriptionstatus>"
    Then user validates the subscription updated with status "<status>"

    Examples:
    |plancode|Displayname|monthlyprice|currency|Descriptionname|subscriptionstatus|status|
    |        |           |            |        |               |                  |failure|
    |Plan001 |Test Plan  |  200       | USD    |This is a test plan description|Active|success|

    Scenario: Verify subscription page content delete option
    When user clicks delete button and validates the subscription delete confirmation message
    When user cancel the  delete message subscription plan
    When user clicks on the confirm delete button and validates the subscription deleted confirmation message
    Then user validates the subscription deleted with status "success"
    