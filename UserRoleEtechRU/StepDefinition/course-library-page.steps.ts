import { Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CourseLibraryPage } from '../Pages/courseLibraryPage';
import { LearnerPage } from '../Pages/learnerPage';
import { testData } from '../TestData/testData';
import { CourseWorld } from '../Support/world';

When(
  'I open the Course Library page',
  async function (this: CourseWorld) {
    await new LearnerPage(this.getPage()).openSection('Course Library');
  },
);

When(
  'I search the course library for {string}',
  async function (this: CourseWorld, courseName: string) {
    await new LearnerPage(this.getPage()).searchCourse(courseName);
  },
);

Then(
  'I see course {string} in the search results',
  async function (this: CourseWorld, courseName: string) {
    await expect(
      this.getPage().getByRole('link', { name: courseName, exact: true }).first(),
    ).toBeVisible();
  },
);

When(
  'I filter by the configured course category',
  async function (this: CourseWorld) {
    await new LearnerPage(this.getPage()).clearCourseSearch();
    await new CourseLibraryPage(this.getPage()).filterByCategory(
      testData.category,
    );
  },
);

When(
  'I open the first course in the filtered library',
  async function (this: CourseWorld) {
    await new CourseLibraryPage(this.getPage()).openFirstCourse();
  },
);

Then('I am viewing a course page', async function (this: CourseWorld) {
  await expect(this.getPage()).toHaveURL(/\/course\/view\.php\?id=\d+/);
});
