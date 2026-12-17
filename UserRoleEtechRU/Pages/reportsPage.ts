import { expect, type Page } from '@playwright/test';
import { testData } from '../TestData/testData';

export class ReportsPage {
  constructor(private readonly page: Page) {}

  async open(reportName: string): Promise<void> {
    const reportLink = this.page.getByRole('link', {
      name: reportName,
      exact: true,
    });
    const previousUrl = this.page.url();
    await reportLink.evaluate(link => (link as HTMLAnchorElement).click());
    await expect(this.page).not.toHaveURL(previousUrl);
    await expect(this.page).toHaveURL(/custom_report\.php\?report=/);
    await expect(this.page.locator('body')).toContainText(reportName);
  }

  async prepareCategory(): Promise<void> {
    await this.page
      .getByRole('combobox', { name: 'All' })
      .first()
      .click();
    await this.page
      .getByRole('option', {
        name: testData.report.category,
        exact: true,
      })
      .click();
    await this.setDates();
    await this.search();
    await expect(this.page.locator('body')).toContainText(
      `Category : ${testData.report.category}`,
    );
  }

  async applyFilters(status: string): Promise<void> {
    const selectedCourse = await this.page
      .locator('#id_filter_course option:checked')
      .textContent();
    if (selectedCourse?.trim() !== testData.courses.anxietyAndStress) {
      await this.page
        .getByRole('combobox', { name: selectedCourse?.trim() ?? 'All' })
        .first()
        .click();
      await this.page
        .getByRole('option', {
          name: testData.courses.anxietyAndStress,
          exact: true,
        })
        .click();
    }
    await this.page.locator('#id_filter_completionstatus').selectOption({
      label: status,
    });
    await this.setDates();
    await this.search();
    await expect(this.page.locator('body')).toContainText(`Status : ${status}`);
  }

  private async setDates(): Promise<void> {
    await this.page.locator('[name="filter_startdate"]').fill(
      testData.report.startDate,
    );
    await this.page.locator('[name="filter_enddate"]').fill(
      testData.report.endDate,
    );
  }

  private async search(): Promise<void> {
    await this.page.getByRole('button', { name: 'Search', exact: true }).click();
  }

  async downloadReport(): Promise<string> {
    const downloadMenu = this.page.getByRole('button', { name: /Download/i });
    await downloadMenu.evaluate(button =>
      (button as HTMLButtonElement).click(),
    );
    const downloadLink = this.page.getByRole('link', {
      name: 'Download Overall Raw Data',
    });
    await expect(downloadLink).toBeVisible();

    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      downloadLink.evaluate(link => (link as HTMLAnchorElement).click()),
    ]);
    return download.suggestedFilename();
  }
}
