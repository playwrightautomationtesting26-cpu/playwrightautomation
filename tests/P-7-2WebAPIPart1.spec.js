const { test, expect, request } = require('@playwright/test');
const { APIUtils } = require('../utils/APIUtils');

const loginPayload = { userEmail: "amitava2testing@gmail.com", userPassword: "Amit@2010" };
const orderPayload = { orders: [{ country: "India", productOrderedId: "67a8dde5c0d3e6622a297cc8" }] };

let response;

test.beforeAll(async () => {
    const apiContext = await request.newContext();

    const apiUtils = new APIUtils(apiContext, loginPayload);

    console.log("Crete Order API call")
    response = await apiUtils.createOrder(orderPayload)

});

test.beforeEach(() => { }

);


// before all -> test1, test2 , test3

test('Client Page Playwright Test through API call', async ({ page }) => {

    page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token); //200 201

    await page.goto("https://rahulshettyacademy.com/client/");

    console.log("User click on My Orders label");
    await page.locator("button[routerlink*='myorders'] i[class*='handshake']").waitFor();
    await page.locator("button[routerlink*='myorders'] i[class*='handshake']").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr[class*='inserted']");
    const totalOrdersRow = await rows.count();
    for (let i = 0; i < totalOrdersRow; i++) {
        const orderIdrows = await rows.nth(i).locator("th").textContent();
        if (response.orderId.includes(orderIdrows)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderIdDetails = await page.locator("[class='col-text -main']").textContent();
    console.log(orderIdDetails);
    //await page.pause();
    expect(response.orderId.includes(orderIdDetails)).toBeTruthy();
    console.log("My Order summery verified successfully")

});
