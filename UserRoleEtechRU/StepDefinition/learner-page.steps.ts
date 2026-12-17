import { Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { LearnerPage } from '../Pages/learnerPage';
import { CourseWorld } from '../Support/world';

When(
  'I open learner section {string}',
  async function (this: CourseWorld, section: string) {
    await new LearnerPage(this.getPage()).openSection(section);
  },
);

Then(
  'I see learner section {string}',
  async function (this: CourseWorld, section: string) {
    await expect(this.getPage().locator('body')).toContainText(section);
  },
);
