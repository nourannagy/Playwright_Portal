import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage.js';
import { before, beforeEach } from 'node:test';
import { HomePage } from '../pages/homePage.js';


test.beforeEach(async ({ page }) => {
 const loginPage = new LoginPage(page);
    await loginPage.gotoSystem();
})

test('Login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    await loginPage.enterUsername('aku.admin3');
    await loginPage.enterPassword('Password_1234');
    await loginPage.clickLoginButton();
    await homePage.assertOnWelcomeText('Mike Mike');
});