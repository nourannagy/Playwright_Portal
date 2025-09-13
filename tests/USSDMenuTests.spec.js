import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage.js';
import { USSDCodePage } from '../pages/USSDCode.js';
import { before, beforeEach } from 'node:test';
import { HomePage } from '../pages/homePage.js';
import { USSDMenuPage } from '../pages/USSDMenu.js';

test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotoSystem();
    await loginPage.login('aku.admin3', 'Password_1234');
    const homePage = new HomePage(page);
    await homePage.assertOnWelcomeText('Mike Mike');        
})

test('USSD Menu Page Test', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.openUSSDMenuPage();

    const ussdMenuPage = new USSDMenuPage(page);
    await ussdMenuPage.assertOnUSSDMenuPage();
});
