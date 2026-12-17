@UserFlow
Feature: Etech RU reports pages
  Learners can filter configured reports and download course completion data.

  Scenario Outline: Filter a report page
    Given I sign in to the Etech RU staging site as a learner
    When I open report "<reportName>"
    And I prepare the configured report category and date filters
    And I filter the report by status "<status>"
    Then report results show status "<status>"

    Examples:
      | reportName           | status    |
      | Course Completion    | Completed |
      | User Report          | Completed |
      | Activity Completion  | Completed |

  Scenario: Download the configured course completion report
    Given I sign in to the Etech RU staging site as a learner
    When I open report "Course Completion"
    And I prepare the configured report category and date filters
    And I filter the report by status "Completed"
    When I download the report
    Then a report file is downloaded
