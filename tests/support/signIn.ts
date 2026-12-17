import type { Page } from '@playwright/test';
import { LoginPage } from '../../UserRoleEtechRU/Pages/loginPage';
import type { TestUser } from '../../UserRoleEtechRU/TestData/testData';
import { testData } from '../../UserRoleEtechRU/TestData/testData';

export async function signIn(
  page: Page,
  user: TestUser = testData.users.learner,
): Promise<void> {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.signIn(user.username, user.password);
}
