
const { When, Then, Given } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { playwright } = require('@playwright/test');
const { timeout } = require('@cucumber/cucumber');
const { POManager } = require('../../pageobjects/POManager');

Given('Login to Ecommerce application with {string} and {string}', { timeout: 90 * 1000 }, async function (userEmail, password) {

    const loginPage = await this.poManager.getLoginPage();
    //await this.page.goto("https://rahulshettyacademy.com/client/");
    await this.loginPage.goTo(); // not working
    console.log("Title of the page: " + await this.page.title());
    await expect(this.page).toHaveTitle("Let's Shop");
    console.log("Title validation passed");
    await loginPage.validLogin(userEmail, password);
});

When('Add {string} to Cart', { timeout: 90 * 1000 }, async function (productName) {
    this.dashBoardPage = await this.poManager.getDashBoardPage();
    await this.dashBoardPage.searchProductAddCart(productName);
    await this.dashBoardPage.navigateToCart();
});

Then('Verify {string} is displayed in the Cart', { timeout: 90 * 1000 }, async function (productName) {
    this.cartPage = await this.poManager.getCartPage();
    await this.cartPage.verifyProductIsDisplayed(productName);
    await this.cartPage.checkout();
});

When('Enter valid details and place the order', { timeout: 90 * 1000 }, async function () {
    this.orderReviewPage = await this.poManager.getOrderReviewPage();
    await this.orderReviewPage.searchCountryAndSelect("ind", "India");
    this.orderId = await this.orderReviewPage.submitAndGetOrderId();
    console.log(this.orderId);
});

Then('Verify Order is present in the OrderHistory', { timeout: 90 * 1000 }, async function () {
    await this.dashBoardPage.navigateToorders();
    this.orderHistoryPage = await this.poManager.getOrderHistoryPage();
    await this.orderHistoryPage.searchOrderAndSelect(this.orderId);
    expect(this.orderId.includes(await this.orderHistoryPage.getOrderId())).toBeTruthy();
});

Given('Login to demo application with {string} and {string}', { timeout: 90 * 1000 }, async function (username, password) {

    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await this.page.title());
    await expect(await this.page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy")

    //css-  //type and fill
    await this.page.locator("[name='username']").fill(username);
    await this.page.locator("[name='password']").fill(password);
    await this.page.locator("[name='signin']").click();

});

Then('Verify error message is displayed', { timeout: 90 * 1000 }, async function () {
    //wait until this locator shown up page
    console.log(await this.page.locator("[style*='block']").textContent());
    await expect(await this.page.locator("[style*='block']")).toContainText("Incorrect");

});