const { copyFileSync } = require("fs");
import { expect, type Locator, type Page } from '@playwright/test';


export class DashBoardPage {

    page:Page;
    products:Locator
    productsText: Locator
    cart: Locator
    orders: Locator

    constructor(page:Page) {
        this.page = page;
        this.products = page.locator(".card-body");
        this.productsText = page.locator(".card-body b");
        this.cart = page.locator("button[routerlink*='cart'] [class*='cart']");
        this.orders = page.locator("button[routerlink*='myorders'] i[class*='handshake']")
    }


    async searchProductAddCart(productName:string) {
        await this.productsText.first().waitFor();
        const titles = await this.productsText.allTextContents();
        console.log(titles);
        const count = await this.productsText.count();
        console.log(count);
        for (let i = 0; i < count; i++) {
            console.log("For loop started");
            if (await this.products.nth(i).locator("b").textContent() == productName) {
                // Add To Cart
                await this.products.nth(i).locator("text= Add To Cart").click();
                console.log("For loop end");
                break;
            }
        }
        console.log("product added to Cart: " + productName)
    }
    async navigateToCart()
    {
        await this.cart.click();
        console.log("User click on Cart tab")
    }

    async navigateToorders()
    {
        await this.orders.click();
    }
}

module.exports = {DashBoardPage};