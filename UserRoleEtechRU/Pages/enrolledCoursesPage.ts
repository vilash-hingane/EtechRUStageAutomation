import { expect, type Page } from '@playwright/test';

export class EnrolledCoursesPage {
  constructor(private readonly page: Page) {}

  async openStatusTab(name: string): Promise<void> {
    const tab = this.page.getByRole('tab', { name: new RegExp(name, 'i') });
    await tab.click();
    await expect(tab).toHaveAttribute('aria-selected', 'true');
    await expect(this.page.getByRole('tabpanel')).toBeVisible();
  }
}
