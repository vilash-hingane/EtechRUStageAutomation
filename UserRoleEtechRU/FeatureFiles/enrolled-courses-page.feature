@UserFlow
Feature: Etech RU enrolled courses page
  Learners can view the status tabs for their enrolled courses.

  Scenario Outline: View an enrolled courses status tab
    Given I sign in to the Etech RU staging site as a learner
    When I open the Enrolled Courses page
    And I select enrolled courses tab "<tabName>"
    Then enrolled courses tab "<tabName>" is selected

    Examples:
      | tabName              |
      | Courses in progress  |
      | Completed courses    |
      | Bookmarked courses   |
