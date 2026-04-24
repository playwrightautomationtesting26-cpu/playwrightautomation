const {test, expect} = require('@playwright/test');
const { text } = require('stream/consumers');


test('Client Page Playwright Test Valid User', async ({browser})=>{
  
    const context = await browser.newContext();
    const page = await context.newPage();

    const userEmail = page.locator("[id='userEmail']");
    const pwd = page.locator("[id='userPassword']");
    const loginBtn = page.locator("[type='submit']");
    const cardTitlesDetails =page.locator(".card-body b");

    await page.goto("https://rahulshettyacademy.com/client/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Let's Shop")
    //css-  //type and fill
    await userEmail.fill("");
    await userEmail.fill("amitava2testing@gmail.com");

    await pwd.fill("");
    await pwd.fill("Amit@2010");

    console.log("User click on Login button");
    await loginBtn.click();


    //console.log(await cardTitlesDetails.first().textContent());
    await page.waitForLoadState('networkidle'); // wait until all Network call till done the idle state
    await cardTitlesDetails.first().waitFor();
    const allTitles = await cardTitlesDetails.allTextContents();
    console.log(allTitles);

});

test('UI control Drop Down', async ({page})=>{
  
    const userName = page.locator("[name='username']");
    const password = page.locator("[name='password']");
    const ddButton = page.locator("select.form-control");
    const signBtn = page.locator("[name='signin']");
    const cardTitles =page.locator(".card-body a");

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy")
    //css-  //type and fill
    await userName.fill("");
    await userName.fill("rahulshettyacademy");

    await password.fill("");
    await password.fill("learning");

    await ddButton.selectOption("consult");
    await page.pause(); // It will open the Playwright Inspector

    await signBtn.click();

     console.log(await cardTitles.first().textContent());
    // console.log(await cardTitles.nth(1).textContent());

    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);

});

test('UI control Radio Button and Checkbox', async ({page})=>{
  
    const userName = page.locator("[name='username']");
    const password = page.locator("[name='password']");
    const radioButton = page.locator("[class='customradio']");
    const uiPOPUP = page.locator("#okayBtn");
    const ddButton = page.locator("select.form-control");
    const signBtn = page.locator("[name='signin']");
    const checkbox = page.locator("#terms");
    const cardTitles =page.locator(".card-body a");
    const linkDocument = page.locator("[href*='https://rahulshettyacademy.com/documents-request']");

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy")
    //css-  //type and fill
    await userName.fill("");
    await userName.fill("rahulshettyacademy");

    await password.fill("");
    await password.fill("learning");

    console.log("User selecting the Radion button");
    await radioButton.last().click();
    await uiPOPUP.click();
    console.log(await radioButton.last().isChecked())
    await expect(await radioButton.last()).toBeChecked();

    console.log("User selecting the Checkbox");
    await checkbox.click();
    await expect(await checkbox).toBeChecked();
    await checkbox.uncheck();
    await expect(await checkbox.isChecked()).toBeFalsy();
    console.log("User verify visibilty on link");
    await expect(linkDocument).toHaveAttribute("class","blinkingText");
    await signBtn.click();
});

test('Child Window handle', async ({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();

    const linkDocument = page.locator("[href*='https://rahulshettyacademy.com/documents-request']");
    const userName = page.locator("[name='username']");
    const password = page.locator("[name='password']");
    const signBtn = page.locator("[name='signin']");
    
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");

    console.log("User click on link");
    const [newPage] = await Promise.all(
        [
            context.waitForEvent('page'), //listen for any new page pending, rejected and fulfilled
            linkDocument.click(), 
        ]) // new page is opened
    console.log("User is on Child Window page");
   const paratext = await newPage.locator("[class='im-para red']").textContent();
   console.log(paratext);

   const arrayText = paratext.split("@");
   const domainName = arrayText[1].split(" ")[0];
   console.log(domainName);

   await userName.fill(domainName);
   /*await page.pause(); */
   console.log(await userName.textContent());
   await password.fill("learning");
   console.log("User click on Sign In button")
   await signBtn.click();
    
});

test('Client App login', async ({browser})=>{
  
    const context = await browser.newContext();
    const page = await context.newPage();
    const email = "amitava2testing@gmail.com";
    const userEmail = page.locator("[id='userEmail']");
    const pwd = page.locator("[id='userPassword']");
    const loginBtn = page.locator("input[type='submit']");
    const cardTitlesDetails =page.locator("[class='card-body']");
    //const productName = "Banarsi Saree";
    const productName = "IPHONE 13 PRO";
    const cartLabel =  page.locator("button[routerlink*='cart'] [class*='cart']");
    const Checkoutbutton = page.locator("text=Checkout");
    const selectCounty = page.locator("[placeholder*='Country']");
    const userNamelblVerify = page.locator("div[class*='user__name'] label[type='text']");
    const placeOrderBtn = page.locator("text=Place Order ");
    const ordersLabel =  page.locator("button[routerlink*='myorders'] i[class*='handshake']");
    const orderRow = page.locator("tbody tr[class*='inserted']");
    






    await page.goto("https://rahulshettyacademy.com/client/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Let's Shop");
    //css-  //type and fill
    await userEmail.fill("");
    await userEmail.fill(email);

    await pwd.fill("");
    await pwd.fill("Amit@2010");

    console.log("User click on Login button");
    ///await loginBtn.waitFor();
    await loginBtn.click();


    //console.log(await cardTitlesDetails.first().textContent());
    await page.waitForLoadState('networkidle');
    await cardTitlesDetails.first().waitFor();
    const allTitles = await cardTitlesDetails.allTextContents();
    console.log(allTitles);

    const countRes = await cardTitlesDetails.count();
    console.log(countRes);
    for(let i=0; i<countRes;i++){
        console.log("For loop started");
        if(await cardTitlesDetails.nth(i).locator("b").textContent()==productName){
            // Add To Cart
            await cardTitlesDetails.nth(i).locator("text= Add To Cart").click();
            console.log("For loop end");
            break;
        }
    }
    console.log("User click on Cart label");
    await cartLabel.waitFor();
    await cartLabel.click();
    await page.locator("div li").first().waitFor();
    const boolRes = await page.locator("h3:has-text('IPHONE 13 PRO')").isVisible();
    //const boolRes = await page.locator("h3:has-text('Banarsi Saree')").isVisible();
    expect(boolRes).toBeTruthy();
    console.log("My Cart details verified successfully");

    console.log("User Checkout the product - Auto suggestion dropdown");
    await Checkoutbutton.waitFor();
    await Checkoutbutton.click();
    //await selectCounty.type("ind",{delay:100});
     await selectCounty.pressSeqentially('ind',{delay:100});
    const selectCountyResult = await page.locator("section[class*='ta-results']");
    await selectCountyResult.waitFor();
    const countryDetailsCount = await selectCountyResult.locator("button").count();
    for(let i=0; i<countryDetailsCount;i++){
        const text = await selectCountyResult.locator("button").nth(i).textContent();
        console.log(text);
        if(text===" India"){
            await selectCountyResult.locator("button").nth(i).click();
            break;
        }
    }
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
    for(let i=0; i<totalOrdersRow;i++){
        const orderIdrows =await rows.nth(i).locator("th").textContent();
        if(orderId.includes(orderIdrows)){
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderIdDetails = await page.locator("[class='col-text -main']").textContent(); 
    expect(orderId.includes(orderIdDetails)).toBeTruthy();

    console.log("My Order summery verified successfully")

    await page.pause();
});
