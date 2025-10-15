import { test } from '@playwright/test'
import { LoginPage } from '../Pages/loginPage'

test.describe('Login functionality', () => {
    let loginPage: LoginPage
  
    test.beforeEach(async ({ page }) => {
      loginPage = new LoginPage(page)
      await loginPage.openPage()
    })
  
    test('Valid login', async () => {
      await loginPage.loginWithValidCredentials()
    })
  
    test('Invalid login', async () => {
      await loginPage.loginWithInvalidCredentials()
    })
  })
  