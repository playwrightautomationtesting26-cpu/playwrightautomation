const { test, expect, request } = require('@playwright/test');
const { APIUtils } = require('../utils/APIUtils');

const loginPayload = { userEmail: "amitava2testing@gmail.com", userPassword: "Amit@2010" };
const orderPayload = { orders: [{ country: "India", productOrderedId: "67a8dde5c0d3e6622a297cc8" }] };
const fakePayloadOrders = { data: [], message: "No Orders" };

let response;

test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayload);
    console.log("Crete Order API call")
    response = await apiUtils.createOrder(orderPayload)

});

test.beforeEach(() => {

}

);


// before all -> test1, test2 , test3

test('Place an Order', async ({ page }) => {

    page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token); //200 201

    await page.goto("https://rahulshettyacademy.com/client/");
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
            //intercepting response - API response -> {Playwright fake response} browser -> render data on front end
            const response = await page.request.fetch(route.request());
            let body = JSON.stringify(fakePayloadOrders);
            route.fulfill(
                {
                    response,
                    body,
                });
        });

    console.log("User click on My Orders label");
    await page.locator("button[routerlink*='myorders'] i[class*='handshake']").waitFor();
    await page.locator("button[routerlink*='myorders'] i[class*='handshake']").click();
    
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")
    
    console.log(await page.locator(".mt-4").textContent());
});
