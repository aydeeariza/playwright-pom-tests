import { Page, Locator, expect } from '@playwright/test'
import { BasePage } from './basePage'

export class TablesPage extends BasePage {
  private readonly $table: Locator
  private readonly $headers: Locator

  constructor(page: Page) {
    super(page)
    this.$table = page.locator('#table1')
    this.$headers = this.$table.locator('thead th')
  }

  async openPage() {
    await this.goto('/tables')
  }

  async sortByDueDescending() {
    await this.$headers.nth(3).click() // first click ascending
    await this.$headers.nth(3).click() // second click descending
    const headerText = await this.$headers.nth(3).textContent()
    expect(headerText?.trim()).toBe('Due')
  }

  async verifyDueOfSecondRow(expectedValue: string) {
    const dueCell = this.$table.locator('tbody tr').nth(1).locator('td').nth(3)
    await expect(dueCell).toHaveText(expectedValue)
  }

  async verifyTableIsVisible() {
    await expect(this.$table).toBeVisible()
  }
}
