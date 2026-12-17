import { Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ReportsPage } from '../Pages/reportsPage';
import { CourseWorld } from '../Support/world';

When(
  'I open report {string}',
  async function (this: CourseWorld, reportName: string) {
    await new ReportsPage(this.getPage()).open(reportName);
  },
);

When(
  'I prepare the configured report category and date filters',
  async function (this: CourseWorld) {
    await new ReportsPage(this.getPage()).prepareCategory();
  },
);

When(
  'I filter the report by status {string}',
  async function (this: CourseWorld, status: string) {
    await new ReportsPage(this.getPage()).applyFilters(status);
  },
);

Then(
  'report results show status {string}',
  async function (this: CourseWorld, status: string) {
    await expect(this.getPage().locator('body')).toContainText(
      `Status : ${status}`,
    );
  },
);

When('I download the report', async function (this: CourseWorld) {
  this.downloadedReportName = await new ReportsPage(
    this.getPage(),
  ).downloadReport();
});

Then('a report file is downloaded', async function (this: CourseWorld) {
  expect(this.downloadedReportName).toBeTruthy();
});
