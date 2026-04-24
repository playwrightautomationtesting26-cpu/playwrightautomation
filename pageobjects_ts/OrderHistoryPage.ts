import { expect, type Locator, type Page } from '@playwright/test';

export class OrderHistoryPage {
    
    page: Page;
    ordersTable:Locator;
    rows: Locator;
    orderIdDetails:Locator;

    constructor(page:Page) {
        this.page = page;
        this.ordersTable = page.locator("tbody");
        this.rows = page.locator("tbody tr");
        this.orderIdDetails = page.locator("[class='col-text -main']");


    }

    async searchOrderAndSelect(orderId:any) {
        await this.ordersTable.waitFor();
        const totalOrderscount = await this.rows.count();
        console.log(totalOrderscount);
        for (let i = 0; i < totalOrderscount; i++) {
            const orderIdvalue = await this.rows.nth(i).locator("th").textContent();
            if (orderId.includes(orderIdvalue)) {
                await this.rows.nth(i).locator("button").first().click();
                break;
            }
        }
    }
    
    async getOrderId(){
        return await this.orderIdDetails.textContent();
    }

}

module.exports = {OrderHistoryPage}