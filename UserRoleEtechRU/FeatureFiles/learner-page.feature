@UserFlow
Feature: Etech RU learner pages
  Learners can navigate to the main areas of their staging account.

  Scenario Outline: Open a learner page
    Given I sign in to the Etech RU staging site as a learner
    When I open learner section "<section>"
    Then I see learner section "<section>"

    Examples:
      | section         |
      | Enrolled Courses |
      | Course Library   |
      | Leaderboard      |
      | Certificates     |
      | Badges           |
      | Calendar         |
      | Challenges       |
