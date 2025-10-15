import { Page, Locator, expect } from '@playwright/test'
import { BasePage } from './basePage'

export class LoginPage extends BasePage {
  private readonly $usernameInput: Locator
  private readonly $passwordInput: Locator
  private readonly $submitButton: Locator
  private readonly $flashMessage: Locator

  constructor(page: Page) {
    super(page)
    this.$usernameInput = page.locator('#username')
    this.$passwordInput = page.locator('#password')
    this.$submitButton = page.locator('button[type="submit"]')
    this.$flashMessage = page.locator('#flash')
  }

  async openPage() {
    await this.goto('/login')
  }

  async loginWithValidCredentials() {
    await this.$usernameInput.fill('tomsmith')
    await this.$passwordInput.fill('SuperSecretPassword!')
    await this.$submitButton.click()
    await expect(this.$flashMessage).toContainText('You logged into a secure area!')
  }

  async loginWithInvalidCredentials() {
    await this.$usernameInput.fill('wrong')
    await this.$passwordInput.fill('wrong')
    await this.$submitButton.click()
    await expect(this.$flashMessage).toContainText('Your username is invalid!')
  }

  async verifyLoginPageIsDisplayed() {
    await expect(this.$usernameInput).toBeVisible()
    await expect(this.$passwordInput).toBeVisible()
    await expect(this.$submitButton).toBeVisible()
  }
}
