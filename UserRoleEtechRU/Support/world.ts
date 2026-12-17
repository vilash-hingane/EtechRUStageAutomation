import { World, setWorldConstructor } from '@cucumber/cucumber';
import type { Browser, BrowserContext, Page } from 'playwright';
import type { CourseDefinition } from '../TestData/testData';

export class CourseWorld extends World {
  browser?: Browser;
  context?: BrowserContext;
  page?: Page;
  selectedCourse?: CourseDefinition;
  downloadedReportName?: string;

  getPage(): Page {
    if (!this.page) {
      throw new Error('Playwright page is not initialized.');
    }

    return this.page;
  }
}

setWorldConstructor(CourseWorld);
