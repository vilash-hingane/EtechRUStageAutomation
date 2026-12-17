import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { LearnerPage } from '../Pages/learnerPage';
import { LoginPage } from '../Pages/loginPage';
import { testData } from '../TestData/testData';
import { CourseWorld } from '../Support/world';

Given(
  'I open the Etech RU staging login page',
  async function (this: CourseWorld) {
    const page = this.getPage();
    await new LoginPage(page).open();
    await expect(page).toHaveURL(/^https:\/\/stage\.etechru\.com\//);
    await expect(
      page.locator('#login_username, input[name="username"]').first(),
    ).toBeVisible();
    await expect(
      page.locator('#login_password, input[name="password"]').first(),
    ).toBeVisible();
  },
);

When(
  'I sign in with configured learner credentials',
  async function (this: CourseWorld) {
    await new LoginPage(this.getPage()).signIn(
      testData.users.learner.username,
      testData.users.learner.password,
    );
  },
);

Then('I see the learner dashboard', async function (this: CourseWorld) {
  await new LearnerPage(this.getPage()).verifyDashboard();
});
