import { Page, Locator, expect } from '@playwright/test'
import { BasePage } from './basePage'

export class DropdownPage extends BasePage {
  private readonly $dropdown: Locator

  constructor(page: Page) {
    super(page)
    this.$dropdown = page.locator('#dropdown')
  }

  async openPage() {
    await this.goto('/dropdown') 
  }

  async selectOption1() {
    await this.$dropdown.selectOption('1')
    await expect(this.$dropdown).toHaveValue('1')
  }

  async selectOption2() {
    await this.$dropdown.selectOption('2')
    await expect(this.$dropdown).toHaveValue('2')
  }

  async verifyDefaultValue() {
    await expect(this.$dropdown).toHaveValue('')
  }
}
