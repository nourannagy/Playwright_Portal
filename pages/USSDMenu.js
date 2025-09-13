import { expect } from '@playwright/test';

export class USSDMenuPage {
  constructor(page) {
    this.page = page;
    // Define locators for the USSD menu page elements
    this.title = page.locator('h3 >> text=USSD Menu');  }

  // Method to assert that we are on the USSD Menu page
  async assertOnUSSDMenuPage() {
    await expect(this.title).toContainText('USSD Menu');
  }

}