const { test,expect } = require('@playwright/test');
const { url } = require('inspector');
const email = "amitava2testing@gmail.com";

test('Security test request intercept', async ({ page }) => {

    const userEmail = page.getByPlaceholder("email@example.com");
    const passsword = page.getByPlaceholder("enter your passsword");
    const loginBtn = page.getByRole("button", { name: 'Login' });
    
 //Login and reach orders page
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

    console.log("User click on My Orders label");
    await page.locator("button[routerlink*='myorders'] i[class*='handshake']").waitFor();
    await page.locator("button[routerlink*='myorders'] i[class*='handshake']").click();


   
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({ url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=67d6192604" })
    )
    await page.locator("button:has-text('View')").first().click();
    //await page.pause();
    await expect(page.locator(".blink_me").last()).toHaveText("You are not authorize to view this order");
});