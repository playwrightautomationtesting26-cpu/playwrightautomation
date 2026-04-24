const{expect} =require('@playwright/test');
class CartPage {
    constructor(page) {
        this.page = page;
        this.cartProducts = page.locator("div li");
        this.productsText = page.locator(".card-body b");
        this.cartTab = page.getByRole("listitem").getByRole("button",{name:'Cart'});
        //this.cartTab = page.locator("button[routerlink*='cart'] [class*='cart']");
        this.checkoutBtn = page.getByRole("button", { name: 'Checkout' });
        //this.checkoutBtn = page.locator("text=Checkout");
        this.orders = page.locator("button[routerlink*='myorders'] i[class*='handshake']");
    }

    async verifyProductIsDisplayed(productName) {

        //await this.cartTab.waitFor();
        await this.cartProducts.first().waitFor();
        await this.getProductorLocator(productName);
        // console.log(" Optional code start ")
        // console.log(this.page.locator("h3:has-text('"+ productName +"')").textContent());  // Optional code
        // console.log(" Optional code end ")
        // const bool = await this.getProductorLocator(productName).toBeVisible();
        //  console.log(bool);
        await this.getProductorLocator(productName);
        console.log(productName);
        // expect(bool).toBeTruthy();

    }
    async getProductorLocator(productName) {
        console.log("Verify the product details ");
        await this.page.locator("h3:has-text('"+ productName+ "')").waitFor();
        console.log(this.page.locator("h3:has-text('"+ productName +"')").textContent());
        return this.page.locator("h3:has-text('"+ productName +"')");
    }

    async checkout() {
        await this.checkoutBtn.click();
        console.log("User click on Checkout button");

    }


}

module.exports = { CartPage };