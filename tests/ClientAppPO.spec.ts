import { test, expect } from '@playwright/test';
import { customtest } from '../utils_ts/test-base';
import { POManager } from '../pageobjects_ts/POManager';


//Json -> string ->js object
const dataset = JSON.parse(JSON.stringify(require('../utils/PlaceOrderTestData.json')));

for (const data of dataset) {
test(`Client App Playwright Test Valid User ${data.productName}`, { tag: ['@e2e', '@Web'] }, async ({ page }) => {

        const poManager = new POManager(page);

        const loginPage = poManager.getLoginPage();
        await page.goto("https://rahulshettyacademy.com/client/");
        //await loginPage.goTo(); // not working
        console.log("Title of the page: " + await page.title());
        await expect(page).toHaveTitle("Let's Shop");
        await loginPage.validLogin(data.userEmail, data.passsword);

        const dashBoardPage = poManager.getDashBoardPage();
        await dashBoardPage.searchProductAddCart(data.productName);
        await dashBoardPage.navigateToCart();


        const cartPage = poManager.getCartPage();
        await cartPage.verifyProductIsDisplayed(data.productName);
        await cartPage.checkout();

        const orderReviewPage = poManager.getOrderReviewPage();
        await orderReviewPage.searchCountryAndSelect("ind", "India");
        let orderId: any;
        orderId = await orderReviewPage.submitAndGetOrderId();
        console.log(orderId);

        await dashBoardPage.navigateToorders();
        const orderHistoryPage = poManager.getOrderHistoryPage();
        await orderHistoryPage.searchOrderAndSelect(orderId);
        expect(orderId.includes(await orderHistoryPage.getOrderId())).toBeTruthy();


});
}

customtest('Client App Playwright Test Valid User', { tag: ['@e2e', '@Web'] }, async ({ page, testDataForOrder }) => {

    const poManager = new POManager(page);

    const loginPage = poManager.getLoginPage();
    await page.goto("https://rahulshettyacademy.com/client/");
    //await loginPage.goTo(); // not working
    console.log("Title of the page: " + await page.title());
    await expect(page).toHaveTitle("Let's Shop");
    await loginPage.validLogin(testDataForOrder.userEmail, testDataForOrder.passsword);

    const dashBoardPage = poManager.getDashBoardPage();
    await dashBoardPage.searchProductAddCart(testDataForOrder.productName);
    await dashBoardPage.navigateToCart();


    const cartPage = poManager.getCartPage();
    await cartPage.verifyProductIsDisplayed(testDataForOrder.productName);
    await cartPage.checkout();

});