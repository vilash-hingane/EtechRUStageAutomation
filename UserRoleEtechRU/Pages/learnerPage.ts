import { expect, type Locator, type Page } from '@playwright/test';

export class LearnerPage {
  constructor(private readonly page: Page) {}

  async verifyDashboard(): Promise<void> {
    await expect(
      this.page.getByRole('heading', { name: 'Dashboard', exact: true }),
    ).toBeVisible();
  }

  async openSection(name: string): Promise<void> {
    const namePattern = new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    const candidates: Locator[] = [
      this.page.getByRole('link', { name: namePattern }),
      this.page.getByRole('button', { name: namePattern }),
      this.page.getByText(namePattern, { exact: true }),
    ];

    for (const candidate of candidates) {
      const firstMatch = candidate.first();
      if (await firstMatch.isVisible()) {
        if (candidate === candidates[0]) {
          const previousUrl = this.page.url();
          await firstMatch.click();
          await expect(this.page).not.toHaveURL(previousUrl);
        } else {
          await firstMatch.click();
        }
        await expect(this.page.locator('body')).toContainText(namePattern);
        return;
      }
    }

    throw new Error(`Could not find a visible navigation item named "${name}".`);
  }

  async searchCourse(courseName: string): Promise<void> {
    const search = this.page.getByRole('searchbox', { name: 'Search courses' });
    await expect(search).toBeVisible();
    await search.fill(courseName);
    await this.page.getByRole('button', { name: 'Search courses' }).click();
    await expect(
      this.page.getByRole('link', { name: courseName, exact: true }).first(),
    ).toBeVisible();
  }

  async clearCourseSearch(): Promise<void> {
    const search = this.page.getByRole('searchbox', { name: 'Search courses' });
    await search.fill('');
    await this.page.getByRole('button', { name: 'Search courses' }).click();
  }
}
