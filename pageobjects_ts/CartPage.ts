import {test, expect, type Locator, type Page } from '@playwright/test';

export class CartPage {

    page: Page;
    cartProducts: Locator;
    productsText: Locator;
    cart: Locator;
    checkoutBtn: Locator;
    orders: Locator;

    constructor(page:Page) {
        this.page = page;
        this.cartProducts = page.locator("div li").first();
        this.productsText = page.locator(".card-body b");
        this.cart = page.locator("button[routerlink*='cart'] [class*='cart']");
        this.checkoutBtn = page.locator("text=Checkout")
        this.orders = page.locator("button[routerlink*='myorders'] i[class*='handshake']");
    }

    async verifyProductIsDisplayed(productName:string) {

        await this.cart.waitFor();
        await this.cartProducts.waitFor();
        await this.getProductorLocator(productName);
        //const bool = await this.getProductorLocator(productName).isVisible();
        const bool = await this.getProductorLocator(productName);
        console.log(bool);
        console.log(productName)
        //expect(bool).toBeTruthy();

    }
    async getProductorLocator(productName:string) {
        await this.page.locator("h3:has-text('"+productName+"')").waitFor();
        console.log(this.page.locator("h3:has-text('"+productName+"')").textContent());
        return this.page.locator("h3:has-text('"+productName+"')");
    }

    async checkout() {
        await this.checkoutBtn.click();
        console.log("User click on Checkout button")

    }
}

module.exports = { CartPage };