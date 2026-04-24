const { test, expect } = require('@playwright/test');
const path = require('path');

let webContext;
const email = "amitava2testing@gmail.com";

test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    const userEmail = page.getByPlaceholder("email@example.com");
    const passsword = page.getByPlaceholder("enter your passsword");
    const loginBtn = page.getByRole("button", { name: 'Login' });

    await page.goto("https://rahulshettyacademy.com/client/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Let's Shop")

    await userEmail.fill("");
    await userEmail.fill(email);

    await passsword.fill("");
    await passsword.fill("Amit@2010");

    console.log("User click on Login button");
    await loginBtn.click();

    await page.waitForLoadState('networkidle');
    await page.pause();  //If not using pause() othrwise browser content is not storing prperly inside state.json
    
    await context.storageState({path: 'state.json'});
    webContext = await browser.newContext({storageState: 'state.json'});

});

test('Client Page Playwright Test Valid User', async () => {

    const page = await webContext.newPage()
    await page.goto("https://rahulshettyacademy.com/client/");

    const cardTitlesDetails = page.locator("div[class='card-body'] b");
    //const productName = "Banarsi Saree";
    const userNamelblVerify = page.locator("div[class*='user__name'] label[type='text']");
    const placeOrderBtn = page.locator("text=Place Order ");
    const ordersLabel = page.locator("button[routerlink*='myorders'] i[class*='handshake']");
    const orderRow = page.locator("tbody tr[class*='inserted']");

    await cardTitlesDetails.first().waitFor();
    const allTitles = await cardTitlesDetails.allTextContents();
    console.log(allTitles);
    const countRes = await cardTitlesDetails.count();
    console.log(countRes);

    await page.locator(".card-body").filter({ hasText: 'ADIDAS ORIGINAL' }).getByRole("button", { name: ' Add To Cart' }).click();
    console.log("User selected the product")

    console.log("User click on Cart label");
    await page.getByRole("listitem").getByRole("button", { name: 'Cart' }).click();

    await page.locator("div li").first().waitFor();
    await expect(page.getByText("ADIDAS ORIGINAL")).toBeVisible();
    console.log("My Cart details verified successfully");

    console.log("User Checkout the product - Auto suggestion dropdown");
    await page.getByRole("button", { name: 'Checkout' }).click();

    await page.getByPlaceholder("Select Country").pressSequentially("ind")
    await page.getByRole("button", { name: 'India' }).nth(1).click();
    console.log("Product Checkout successfully - Auto suggestion dropdown");

    await userNamelblVerify.waitFor();
    const textContent = await userNamelblVerify.textContent();
    console.log(textContent);
    await expect(userNamelblVerify).toHaveText(email);
    console.log(email);
    await placeOrderBtn.waitFor();
    await placeOrderBtn.click();
    console.log("Order place successfully")

    await page.locator(".hero-primary").waitFor();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);

    console.log("User click on My Orders label");
    await ordersLabel.waitFor();
    await ordersLabel.click();
    await page.locator("tbody").waitFor();
    const rows = await orderRow;
    const totalOrdersRow = await rows.count();
    for (let i = 0; i < totalOrdersRow; i++) {
        const orderIdrows = await rows.nth(i).locator("th").textContent();
        if (orderId.includes(orderIdrows)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderIdDetails = await page.locator("[class='col-text -main']").textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();

    console.log("My Order summery verified successfully")

    //await page.pause();
    console.log(" Test case 1 execution is complted ")
});

test(' Test case 2 execution Client Page Playwright Test Valid User copy', async () => {

    const page = await webContext.newPage()
    await page.goto("https://rahulshettyacademy.com/client/");

    const cardTitlesDetails = page.locator(".card-body b");

    await cardTitlesDetails.first().waitFor();
    const allTitles = await cardTitlesDetails.allTextContents();
    console.log(allTitles);
    const countRes = await cardTitlesDetails.count();
    console.log(countRes);
    console.log(" Test case 2 execution is complted ")
});