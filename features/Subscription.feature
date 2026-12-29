Feature:HRMS super Admin panel subscription management

Background:
   Given user login superadmin page successfully
   When user navigates to subscription page

   Scenario Outline:verify subscription page content
    Then user validates the subscription page content
    When user clicks the refresh button and validates the subscription page content
    When use clicks New subscription button and validates the subscription creation page content
    When user enters the subscription plancode "<plancode>"
    When user enters the Displayname "<Displayname>"
    When user enters the monthly price "<monthlyprice>"
    When user enters the currency "<currency>"
     When user enters the Descriptionname "<Descriptionname>"
    Then user validates the subscription created with status "<status>"
    
   
Examples:
    |plancode|Displayname|monthlyprice|currency|Descriptionname|status|
    |        |           |            |        |               |failure|
    |Plan004 |Test Plan  |  100       | USD    |This is a test plan description|success|

    Scenario Outline:verify subscription page content edit option
    Given user clicks edit button and validates the subscription edit page content
    When user enters the Descriptionname "<Descriptionname>"
    Then user validates the subscription updated with status "<status>"

    Examples:
    |Descriptionname|
    |This is an updated test plan description|

    Scenario: Verify subscription page content delete option
    When user clicks delete button and validates the subscription delete confirmation message
    When user cancel the  delete message subscription plan
     When user clicks on the confirm delete button and validates the subscription deleted confirmation message
    Then user validates the subscription deleted with status "success"


    Scenario: Verify Billing and MRR Overview
    When user clicks the Billing & MRR Overview tab
    Then user validates the revenue telemetry section
    
    
 
  Scenario Outline: Verify Transactions and Invoices search and filters
    When user clicks the Transactions & Invoices tab
    Then user validates the transaction history section
    Then user validates the empty transaction message
    When user searches the transaction  "<searchinvoice>"
    When user selects every status filter option "<statusfilter>"
    When user selects every gateway filter option "<gatewayfilter>"
    When user validates the transaction history with status "<status>"
    When user clicks the refresh button
   
Examples:
    |searchinvoice|statusfilter|gatewayfilter|status|
    |             |All Statuses         |All Statuses |failure|
    |INV0001     |Pending              |All Statuses |Success|
    