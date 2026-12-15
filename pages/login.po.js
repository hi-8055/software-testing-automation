const { expect } = require('@playwright/test');

class LoginPage{
    constructor(page){
        this.page = page;

        //Locators
        this.emailInput = page.locator('#email');
        this.passwordInput = page.locator('#password');
        this.submitButton = page.locator('#submit');

        this.errorMessage = page.locator('#error');

        this.dashboardHeading = page.locator('h1');
    }

    async navigate() {
        await this.page.goto('/login');
    }
    
    async enterEmail(email){
        await this.emailInput.fill(email);
    }

    async enterPassword(password){
        await this.passwordInput.fill(password);
    }

    async clickSubmit(){
        await this.submitButton.click();
    }

    async login(username, password) {
        await this.enterEmail(username);
        await this.enterPassword(password)
        await this.clickSubmit()
    }

    async verifySuccessfulLogin(){
        await expect(this.page).toHaveURL(/contactList/);
    }

    async verifyErrorMessage(expectedMessage) {
        await  expect(this.errorMessage).toContainText(expectedMessage);
    }
}

module.exports = LoginPage;