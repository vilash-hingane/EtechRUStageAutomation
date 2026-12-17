@UserFlow
Feature: Etech RU course library page
  Learners can search the library and open courses from a category.

  Scenario Outline: Search the course library
    Given I sign in to the Etech RU staging site as a learner
    When I open the Course Library page
    And I search the course library for "<courseName>"
    Then I see course "<courseName>" in the search results

    Examples:
      | courseName                  |
      | Morse Final Exam 2           |
      | A Taste of NLA               |

  Scenario: Filter a category and open its first course
    Given I sign in to the Etech RU staging site as a learner
    When I open the Course Library page
    And I filter by the configured course category
    And I open the first course in the filtered library
    Then I am viewing a course page
