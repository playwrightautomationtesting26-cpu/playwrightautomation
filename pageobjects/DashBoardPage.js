const { copyFileSync } = require("fs");

class DashBoardPage {
    constructor(page) {
        this.page = page;
        this.products = page.locator(".card-body");
        this.productsText = page.locator(".card-body b");
        //this.cart = page.locator("button[routerlink*='cart']");
        this.cart = page.getByRole("listitem").getByRole("button",{name:'Cart'});
        this.orders = page.locator("button[routerlink*='myorders'] i[class*='handshake']")
    }


    async searchProductAddCart(productName) {
        await this.productsText.first().waitFor();
        const titles = await this.productsText.allTextContents();
        console.log("Product title: " + titles);
        const count = await this.productsText.count();
        console.log(" Total product count: " + count);
        for (let i = 0; i < count; i++) {
            console.log("For loop started");
            if (await this.products.nth(i).locator("b").textContent() == productName) {
                // Add To Cart
                await this.products.nth(i).locator("text= Add To Cart").click();
                console.log("For loop end");
                break;
            }
        }
        console.log("product added to Cart: " + productName);
    }
    async navigateToCart() {
        await this.cart.click();
        console.log("User clicked on Cart tab");
    }

    async navigateToorders() {
        await this.orders.click();
        console.log("User click on Orders tab");
    }
}

module.exports = { DashBoardPage };