import { test } from '@playwright/test'
import { DropdownPage } from '../Pages/dropdownPage'

test.describe('Dropdown interactions', () => {
    let dropdown: DropdownPage
  
    test.beforeEach(async ({ page }) => {
      dropdown = new DropdownPage(page)
      await dropdown.openPage()
      await dropdown.verifyDefaultValue()
    })
  
    test('Select Option 1', async () => {
      await dropdown.selectOption1()
    })
  
    test('Select Option 2', async () => {
      await dropdown.selectOption2()
    })
  })
