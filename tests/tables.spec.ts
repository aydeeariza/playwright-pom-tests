import { test } from '@playwright/test'
import { TablesPage } from '../Pages/tablesPage'

test.describe('Tables tests', () => {
    let tablesPage: TablesPage
  
    test.beforeEach(async ({ page }) => {
      tablesPage = new TablesPage(page)
      await tablesPage.openPage()
      await tablesPage.verifyTableIsVisible()
    })
  
    test('Sort Due column descending', async () => {
      await tablesPage.sortByDueDescending()
    })
  
    test('Verify Due of second row', async () => {
      await tablesPage.verifyDueOfSecondRow('$51.00')
    })
  })