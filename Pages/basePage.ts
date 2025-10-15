import { Page, expect } from '@playwright/test'

export class BasePage {
  protected readonly page: Page
  protected readonly baseUrl = 'https://the-internet.herokuapp.com'

  constructor(page: Page) {
    this.page = page
  }

  async goto(path: string) {
    const fullUrl = `${this.baseUrl}${path}`
    await this.page.goto(fullUrl)
    await expect(this.page).toHaveURL(fullUrl)
  }
}
