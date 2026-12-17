import { Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { EnrolledCoursesPage } from '../Pages/enrolledCoursesPage';
import { LearnerPage } from '../Pages/learnerPage';
import { CourseWorld } from '../Support/world';

When(
  'I open the Enrolled Courses page',
  async function (this: CourseWorld) {
    await new LearnerPage(this.getPage()).openSection('Enrolled Courses');
  },
);

When(
  'I select enrolled courses tab {string}',
  async function (this: CourseWorld, tabName: string) {
    await new EnrolledCoursesPage(this.getPage()).openStatusTab(tabName);
  },
);

Then(
  'enrolled courses tab {string} is selected',
  async function (this: CourseWorld, tabName: string) {
    await expect(
      this.getPage().getByRole('tab', { name: new RegExp(tabName, 'i') }),
    ).toHaveAttribute('aria-selected', 'true');
  },
);
