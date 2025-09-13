import { expect } from '@playwright/test';

export class HomePage {
  constructor(page) {
    this.page = page;
    // Define locators for the home page elements
    this.welcomeMessage = page.locator('.welcomeText');
    this.USSDManagementLink = page.locator('.ui-menuitem-text >> text=USSD Management');
    this.USSDCodeLink   = page.locator('.ui-menuitem-text >> text=USSD Code');
    this.USSDCodeTitle = page.locator('h3 >> text=USSD Code');
    this.USSDMenuLink = page.locator('.ui-menuitem-text >> text=USSD Manage Screen');
    this.USSDMenuTitle = page.locator('h3 >> text= USSD Menu');
  }
// define methods for the home page actions
async openUSSDCodePage() {
    await this.USSDManagementLink.click();
    await this.USSDCodeLink.click();
}
async openUSSDMenuPage() {
    await this.USSDManagementLink.click();
    await this.USSDMenuLink.click();
}

// Define assertions for the home page actions
  async assertOnWelcomeText(text) {
    await expect(this.welcomeMessage).toBeVisible();
    const actualText = await this.welcomeMessage.textContent();
  console.log(`Expected: "${text}"`);
  console.log(`Actual:   "${actualText}"`);
    await expect(this.welcomeMessage).toHaveText(text);
  }

    async assertOnUSSDCodePage() {
        await expect(this.USSDCodeTitle).toContainText('USSD Code');
    }

    async assertOnUSSDMenuPage() {
        await expect(this.USSDMenuTitle).toContainText('USSD Menu');
    }
}
