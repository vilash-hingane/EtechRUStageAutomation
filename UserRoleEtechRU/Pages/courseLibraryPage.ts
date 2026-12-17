import { expect, type Page } from '@playwright/test';

export class CourseLibraryPage {
  constructor(private readonly page: Page) {}

  async filterByCategory(category: string): Promise<void> {
    await this.page.getByRole('button', { name: 'Filters' }).click();
    const categoryCheckbox = this.page.getByRole('checkbox', {
      name: new RegExp(category, 'i'),
    });
    await categoryCheckbox.evaluate(checkbox => {
      const input = checkbox as HTMLInputElement;
      if (!input.checked) {
        input.click();
      }
    });
    await expect(categoryCheckbox).toBeChecked();
    await expect(this.page.locator('body')).toContainText(category);
  }

  async openFirstCourse(): Promise<void> {
    const course = this.page.locator('a[href*="/course/view.php"]:visible').first();
    await expect(course).toBeVisible();
    await Promise.all([
      this.page.waitForURL(/\/course\/view\.php/),
      course.evaluate(anchor => (anchor as HTMLAnchorElement).click()),
    ]);
  }
}
