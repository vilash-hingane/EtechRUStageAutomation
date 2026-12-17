import { Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CoursePage } from '../Pages/coursePage';
import { testData } from '../TestData/testData';
import { CourseWorld } from '../Support/world';

When(
  'I open course {string}',
  async function (this: CourseWorld, courseTitle: string) {
    const course = testData.courseCatalog.find(
      item => item.title === courseTitle,
    );
    if (!course) {
      throw new Error(
        `Course "${courseTitle}" is not in UserRoleEtechRU/TestData/testData.json.`,
      );
    }

    this.selectedCourse = course;
    await new CoursePage(this.getPage()).open(course);
  },
);

When('I enroll in the course if required', async function (this: CourseWorld) {
  await new CoursePage(this.getPage()).enrollIfNeeded();
});

Then('I see the course content', async function (this: CourseWorld) {
  if (!this.selectedCourse) {
    throw new Error('Open a configured course before checking its content.');
  }

  await expect(this.getPage()).toHaveURL(
    new RegExp(
      `/course/view\\.php\\?id=${this.selectedCourse.id}(?:&|$)`,
    ),
  );
  await expect(
    this.getPage().getByRole('link', {
      name: 'Course content',
      exact: true,
    }),
  ).toBeVisible();
});
