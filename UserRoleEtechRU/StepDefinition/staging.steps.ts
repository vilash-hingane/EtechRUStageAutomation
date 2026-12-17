import { Given } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { signIn } from '../../tests/support/signIn';
import { CourseWorld } from '../Support/world';

Given(
  'I sign in to the Etech RU staging site as a learner',
  async function (this: CourseWorld) {
    const page = this.getPage();
    await signIn(page);
    await expect(page).toHaveURL(/^https:\/\/stage\.etechru\.com\//);
  },
);
