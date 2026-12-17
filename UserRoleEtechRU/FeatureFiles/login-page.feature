@UserFlow
Feature: Etech RU staging login page
  Learners can sign in to the staging site using configured credentials.

  Scenario: Sign in with the configured learner account
    Given I open the Etech RU staging login page
    When I sign in with configured learner credentials
    Then I see the learner dashboard
