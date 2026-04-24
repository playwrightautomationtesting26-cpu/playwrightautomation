import { expect, type Locator, type Page } from '@playwright/test';

import path from 'path';


export class LoginPage {

    page: Page;
    userEmail:Locator;
    passsword:Locator;
    loginBtn: Locator;


    constructor(page:Page) {
        this.page = page;
        this.userEmail = page.getByPlaceholder("email@example.com");
        this.passsword = page.getByPlaceholder("enter your passsword");
        this.loginBtn = page.getByRole("button", { name: 'Login' });
    }
    async goTo() {
        await this.page.goto("https://rahulshettyacademy.com/client/");
    }

    async validLogin(userEmail:string, passsword:string) {
        await this.userEmail.fill(userEmail);
        await this.passsword.fill(passsword);
        await this.loginBtn.click();
        console.log("User login successfully");
        await this.page.waitForLoadState('networkidle');
    }
}

module.exports = { LoginPage };