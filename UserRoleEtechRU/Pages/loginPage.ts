import { expect, type Locator, type Page } from '@playwright/test';

export class LoginPage {
  private readonly username: Locator;
  private readonly password: Locator;
  private readonly rememberUsername: Locator;

  constructor(private readonly page: Page) {
    this.username = page.locator('#login_username, input[name="username"]').first();
    this.password = page.locator('#login_password, input[name="password"]').first();
    this.rememberUsername = page.locator('#rememberusername');
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async signIn(username: string, password: string): Promise<void> {
    if (!username || !password) {
      throw new Error(
        'Set username and password environment variables for the selected test user.',
      );
    }

    await this.username.fill(username);
    await this.password.fill(password);
    await this.rememberUsername.evaluate((checkbox: HTMLInputElement) => {
      if (!checkbox.checked) {
        checkbox.click();
      }
    });
    await expect(this.rememberUsername).toBeChecked();
    await this.password.press('Enter');
    await expect(this.page).toHaveURL(/\/my\/$/);
    const levelUpPopup = this.page.locator('#levelup-popup');
    const continueButton = levelUpPopup.getByRole('button', {
      name: 'Continue',
    });
    await continueButton.waitFor({ state: 'visible', timeout: 8000 });
    await continueButton.click();
    await expect(levelUpPopup).toBeHidden();
    await expect(
      this.page.getByRole('heading', { name: 'Dashboard', exact: true }),
    ).toBeVisible();
  }
}
