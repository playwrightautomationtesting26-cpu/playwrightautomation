import { expect, type Locator, type Page } from '@playwright/test';

export class OrderReviewPage {

    page: Page;
    country: Locator;
    autosuggestiondropdown: Locator;
    emailId: Locator;
    placeOrder: Locator
    orderConfirmationText: Locator;
    orderId: Locator;

    constructor(page: Page) {
        this.page = page;
        this.country = page.locator("[placeholder*='Country']");
        this.autosuggestiondropdown = page.locator("section[class*='ta-results']");
        this.emailId = page.locator("div[class*='user__name'] label[type='text']");
        this.placeOrder = page.locator(".action__submit");
        this.orderConfirmationText = page.locator(".hero-primary");
        this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");

    }

    async searchCountryAndSelect(countryCode: string, countryName: string) {
        await this.country.type(countryCode, { delay: 100 });
        await this.autosuggestiondropdown.waitFor();
        const optionsCount = await this.autosuggestiondropdown.locator("button").count();
        console.log(optionsCount);
        for (let i = 0; i < optionsCount; i++) {
            let text: any;
            text = await this.autosuggestiondropdown.locator("button").nth(i).textContent();
            console.log(text);
            if (text.trim() === countryName) {
                await this.autosuggestiondropdown.locator("button").nth(i).click();
                break;
            }
        }
    }

    async verifyEmailId(userEmail:string) {
        await expect(this.emailId).toHaveText(userEmail)
    }

    async submitAndGetOrderId() {
        await this.placeOrder.click();
        await expect(this.orderConfirmationText).toHaveText(" Thankyou for the order. ");
        return await this.orderId.textContent();
    }
}

module.exports = { OrderReviewPage };