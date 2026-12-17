import { test } from '@playwright/test';
import { CoursePage } from '../UserRoleEtechRU/Pages/coursePage';
import { signIn } from './support/signIn';
import { testData } from '../UserRoleEtechRU/TestData/testData';

test('User role: verify configured course content', async ({ page }) => {
  await test.step('Sign in as the configured learner', async () => {
    await signIn(page);
  });

  const coursePage = new CoursePage(page);
  for (const course of testData.courseCatalog) {
    await test.step(`Open and verify course: ${course.title}`, async () => {
      await coursePage.open(course);
    });
    await test.step(`Enroll in course if required: ${course.title}`, async () => {
      await coursePage.enrollIfNeeded();
    });
    await test.step(
      `Review verified course for 10 seconds: ${course.title}`,
      async () => {
        await page.waitForTimeout(10_000);
      },
    );
  }
});
