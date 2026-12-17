@UserFlow
Feature: User Role Etech RU course verification
  Learners sign in and verify the configured course page and content.

  Scenario Outline: Verify course content for "<courseTitle>"
    Given I sign in to the Etech RU staging site as a learner
    When I open course "<courseTitle>"
    And I enroll in the course if required
    Then I see the course content

    Examples:
      | courseTitle                         |
      | PKT_CR-E-Filing_Interpreter Dec 26 |
