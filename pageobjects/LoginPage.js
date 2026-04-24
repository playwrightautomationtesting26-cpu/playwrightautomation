const { test } = require('@playwright/test');
//import test from 'playwright-bdd'
//import { test } from 'playwright-bdd';
//import {test} from '@playwright/test';

class LoginPage {

    constructor(page) {
        this.page = page;
        this.userEmail = page.getByPlaceholder("email@example.com");
        this.passsword = page.getByPlaceholder("enter your passsword");
        this.loginBtn = page.getByRole("button", { name: 'Login' });
    }
    async goTo() {
        await this.page.goto("https://rahulshettyacademy.com/client/");
        await this.page.waitForLoadState('networkidle');
    }

    async validLogin(userEmail, passsword) {
        await this.userEmail.fill(userEmail);
        await this.passsword.fill(passsword);
        await this.loginBtn.click();
        console.log("User login successfully");
        await this.page.waitForLoadState('networkidle');
    }
}

module.exports = { LoginPage };