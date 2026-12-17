import { expect, type Page } from '@playwright/test';
import type { CourseDefinition } from '../TestData/testData';

export class CoursePage {
  constructor(private readonly page: Page) {}

  async open(course: CourseDefinition): Promise<void> {
    await this.page.goto(`/course/view.php?id=${course.id}`);
    await expect(this.page).toHaveURL(
      new RegExp(
        `/(?:course/view|enrol/index)\\.php\\?id=${course.id}(?:&|$)`,
      ),
    );
    await expect(this.page.locator('body')).toContainText(course.title);
  }

  async enrollIfNeeded(): Promise<void> {
    const enrollButton = this.page.getByRole('button', {
      name: 'Enroll me',
      exact: true,
    });

    if (await enrollButton.isVisible()) {
      await enrollButton.scrollIntoViewIfNeeded();
      await enrollButton.click();
      await expect(this.page.getByRole('alert')).toContainText(
        'You are enrolled in the course.',
      );
    }

    await expect(
      this.page.getByRole('link', { name: 'Course content', exact: true }),
    ).toBeVisible();
  }
}
