Feature:HRMS super Admin panel Notification module

Background:
   Given user login superadmin page successfully
   When user navigates to Analytics and Reports page


  Scenario: Verify Platform Analytics page heading
    Then user should see Platform Analytics and Operational Reports heading
    When user verifies the summary cards  of analytics and reports page content

 
  Scenario: Verify Total Organizations card count with page content
    Then user verifies Total Organizations count with page content
    Then user validates the Totalorganisation count to equalwith telemetrylog organisationcount

  Scenario: Verify Allocated Licenses card count with page content
    Then user verifies Allocated Licenses count with page content
    Then user validates the allocatedlicense value with telemetrylog licensecountvaluetotal

  Scenario: Verify Monthly Revenue card with page content
    Then user verifies Monthly Revenue with page content

  Scenario: Verify Microservices Health count with page content
    Then user verifies Microservices Health count with page content

 Scenario: verify subsciption plan breakdown report
  Then user validates professional count in subscription plan to be equal with telemetrylog professional
  Then  user validates Business count in subscription plan to be qual with telemetrylog business

  Scenario: Verify Refresh Reports button
    When user clicks the Refresh Reports button
    Then user verifies updated reports with page content
