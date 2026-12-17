import { After, Before } from '@cucumber/cucumber';
import { chromium } from 'playwright';
import { testData } from '../TestData/testData';
import { CourseWorld } from './world';

Before(async function (this: CourseWorld) {
  this.browser = await chromium.launch({
    headless: process.env.ETECH_HEADLESS !== 'false',
  });
  this.context = await this.browser.newContext({
    baseURL: testData.baseURL,
  });
  this.page = await this.context.newPage();
});

After(async function (this: CourseWorld) {
  try {
    await this.context?.close();
  } finally {
    await this.browser?.close();
  }
});
