import { expect } from '@playwright/test';

export class LoginPage {
    constructor(page) {
    this.page = page;
    // Define locators for the login page elements
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('button[type="submit"]');
    }

    // Method to perform login action
    async gotoSystem() {
    await this.page.goto('http://192.168.4.46:8080/product/');
    }
  
    async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    }

    async enterUsername(username) {
    await this.usernameInput.fill(username);
    }
    async enterPassword(password) {
    await this.passwordInput.fill(password);
    }
    async clickLoginButton() {
    await this.loginButton.click();
    }

}