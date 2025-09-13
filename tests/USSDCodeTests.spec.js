import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage.js';
import { USSDCodePage } from '../pages/USSDCode.js';
import { before, beforeEach } from 'node:test';
import { HomePage } from '../pages/homePage.js';
import { generateRandomUSSDCode } from '../utils/helpers';


test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotoSystem();
    await loginPage.login('aku.admin3', 'Password_1234');
    const homePage = new HomePage(page);
    await homePage.assertOnWelcomeText('Mike Mike');
});

test('USSD Code Page Test', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.openUSSDCodePage();

    const ussdCodePage = new USSDCodePage(page);
    await ussdCodePage.assertOnUSSDCodePage();
});

test('Create new USSD Code', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.openUSSDCodePage();

    const ussdCodePage = new USSDCodePage(page);
    await ussdCodePage.assertOnUSSDCodePage();

    const randomCode = generateRandomUSSDCode();
    await ussdCodePage.createNewUSSDCode(randomCode, 'Test Description');
    await ussdCodePage.assertOnNewUSSDCodePage(randomCode);
});

test('USSD Code Should Not Be Duplicated', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.openUSSDCodePage();

    const ussdCodePage = new USSDCodePage(page);
    await ussdCodePage.assertOnUSSDCodePage();

    const randomCode = generateRandomUSSDCode();
    await ussdCodePage.createNewUSSDCode(randomCode, 'original code Description');
    await ussdCodePage.assertOnNewUSSDCodePage(randomCode);

    // Try to create the same USSD code again
    await ussdCodePage.createNewUSSDCode(randomCode, 'duplicated code Description');
    await ussdCodePage.assertDuplicateError(/already exists/i);
});

test.only('Edit an existing USSD Code', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.openUSSDCodePage();

    const ussdCodePage = new USSDCodePage(page);
    await ussdCodePage.assertOnUSSDCodePage();

    const randomCode = generateRandomUSSDCode();
    await ussdCodePage.createNewUSSDCode(randomCode, 'original code Description');
    await ussdCodePage.assertOnNewUSSDCodePage(randomCode);

    // Edit the existing USSD code
    const updatedDescription = 'edited code Description';
    await ussdCodePage.findAndEditUSSDCode(randomCode, updatedDescription);
    await ussdCodePage.assertEditedUSSDCode(randomCode, updatedDescription);
});
