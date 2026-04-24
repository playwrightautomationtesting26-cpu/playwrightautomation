import { expect, type Locator, type Page } from '@playwright/test';
import { LoginPage } from "./LoginPage";
import { DashBoardPage } from "./DashBoardPage";
import { CartPage } from "./CartPage";
import { OrderReviewPage } from "./OrderReviewPage";
import { OrderHistoryPage } from "./OrderHistoryPage";



export class POManager {
    loginPage: LoginPage;
    dashBoardPage: DashBoardPage;
    cartPage: CartPage;
    orderReviewPage: OrderReviewPage;
    orderHistoryPage: OrderHistoryPage;
    page: Page;

    constructor(page: Page) {
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashBoardPage = new DashBoardPage(this.page);
        this.cartPage = new CartPage(this.page);
        this.orderReviewPage = new OrderReviewPage(this.page);
        this.orderHistoryPage = new OrderHistoryPage(this.page);

    }

    getLoginPage() {
        return this.loginPage;
    }

    getDashBoardPage() {
        return this.dashBoardPage;
    }

    getCartPage() {
        return this.cartPage;
    }

    getOrderReviewPage() {
        return this.orderReviewPage;
    }

    getOrderHistoryPage() {
        return this.orderHistoryPage;
    }

}

module.exports = { POManager };
