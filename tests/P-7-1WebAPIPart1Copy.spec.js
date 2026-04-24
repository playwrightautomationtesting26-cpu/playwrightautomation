const {test, expect, request} = require('@playwright/test');

const loginPayload = {userEmail:"amitava2testing@gmail.com",userPassword:"Amit@2010"};
const orderPayload = {orders:[{country:"India",productOrderedId:"67a8dde5c0d3e6622a297cc8"}]};
                 
let token;
let orderId;

test.beforeAll( async()=>
{
const apiContext = await request.newContext();
const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
    {
        data:loginPayload
    })
await expect(loginResponse.ok()).toBeTruthy();
const loginResponseJson = await loginResponse.json();
token = loginResponseJson.token;
console.log("Token: " + token);
console.log("Token generated successfuly");


console.log("Crete Order API call")
const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
    {
        data: orderPayload,
        headers:{
                   'Authorization': token,
                   'Content-Type': 'application/json'
                },
    })
const orderResponseJson =  await orderResponse.json(); 
console.log(orderResponseJson);
orderId = orderResponseJson.orders[0];
console.log(orderId);

});

test.beforeEach( ()=>
{
    
}

);


// before all -> test1, test2 , test3

test('Place an Order', async ({page})=>{
  
    // Login API
    // const context = await browser.newContext();
    // const page = await context.newPage();

    page.addInitScript(value => {
        window.localStorage.setItem('token',value);
    },token); //200 201
    
    await page.goto("https://rahulshettyacademy.com/client/");

    console.log("User click on My Orders label");
    await page.locator("button[routerlink*='myorders'] i[class*='handshake']").waitFor();
    await page.locator("button[routerlink*='myorders'] i[class*='handshake']").click();
    await page.locator("tbody").waitFor();
    const rows =await page.locator("tbody tr[class*='inserted']");
    const totalOrdersRow = await rows.count();
    for(let i=0; i<totalOrdersRow;i++){
        const orderIdrows =await rows.nth(i).locator("th").textContent();
        if(orderId.includes(orderIdrows)){
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderIdDetails = await page.locator("[class='col-text -main']").textContent(); 
    console.log(orderIdDetails);
    await page.pause();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();
    console.log("My Order summery verified successfully")
   
});
