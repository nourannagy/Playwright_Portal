import { expect } from '@playwright/test';

export class USSDCodePage {
  constructor(page) {
    this.page = page;
    // Define locators for the USSD code page elements
    this.title = page.locator('h3 >> text=USSD Code');
    this.newCodeBtn = page.locator('#null10447');
    this.dialog = page.locator('.ui-dialog-content:visible');
    this.codeNameInput = this.dialog.locator('label:has-text("Name") + input');
    this.codeDescriptionInput = this.dialog.locator('label:has-text("Description") + input');
    this.saveBtn = this.dialog.locator('button:has-text("Save")');
    this.toastMessage = page.locator('.ui-toast-message-content');
    this.editBtn = page.locator('button:has-text("Edit")');
    this.deleteBtn = page.locator('button:has-text("Delete")');
    this.activateBtn = page.locator('button:has-text("Activate")');
    this.deactivateBtn = page.locator('button:has-text("Deactivate")');
  }

  // Define methods for the USSD code page action

  async createNewUSSDCode(name, description) {
    await this.newCodeBtn.click();
    await expect(this.dialog).toBeVisible();
    await this.codeNameInput.fill(name);
    await this.codeDescriptionInput.fill(description);
    await this.saveBtn.click();
    }

  // Define assertions for the USSD code page actions
  async assertOnUSSDCodePage() {
    await expect(this.title).toContainText('USSD Code');
  }

  async assertOnNewUSSDCodePage(USSDCodeName) {
    await expect(this.page.locator(`//table//td[normalize-space(.)='${USSDCodeName}']`)).toBeVisible();
  }

  async assertDuplicateError(message) {
    const lastToast = this.toastMessage.last();
    const actualText = await lastToast.textContent();
    console.log(`Expected:   "${message}"`);
    console.log(`Actual Toast Message: "${actualText}"`);
    await expect(lastToast).toHaveText(message, { timeout: 5000 });
  }


  // async editAnExistingUSSDCode(newName, newDescription) {
  //   await this.editBtn.click();
  //   await expect(this.dialog).toBeVisible();
  //   await this.codeNameInput.fill(newName);
  //   await this.codeDescriptionInput.fill(newDescription);
  //   await this.saveBtn.click();
  // }
  // async assertEditedUSSDCode(newName, newDescription) {
  //   await expect(this.page.locator(`//table//td[normalize-space(.)='${newName}']`)).toBeVisible();
  //   await expect(this.page.locator(`//table//td[normalize-space(.)='${newDescription}']`)).toBeVisible();
  // }

async findAndEditUSSDCode(codeName, newDescription) {
  let found = false;

  while (!found) {
    const codeLocator = this.page.locator(`//table//td[normalize-space(.)='${codeName}']`);

    if (await codeLocator.count() > 0) {
      // Found the code → click edit
      const row = codeLocator.first().locator('..'); // parent row
      await row.locator('button:has-text("Edit")').click();

      // Fill new values
      await expect(this.dialog).toBeVisible();
      await this.codeNameInput.fill(codeName);
      await this.codeDescriptionInput.fill(newDescription);
      await this.saveBtn.click();
      found = true;
    } else {
      // Move to next page if exists
      const nextBtn = this.page.locator('//button[contains(.,"Next")]');
      if (await nextBtn.isEnabled()) {
        await nextBtn.click();
        await this.page.waitForLoadState('networkidle');
      } else {
        throw new Error(`USSD Code ${codeName} not found in any page`);
      }
    }
  }
}
}