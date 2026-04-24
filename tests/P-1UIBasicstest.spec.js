const {test, expect} = require('@playwright/test');
const { request } = require('http');



test('Browser Context Playwright Test', async ({browser})=>{

    //Playwright code--
    //Step 1- Open browser
    //Step 2- Enter u/p 
    //Step 3- Click

    //Chrome - Plugins / Cookies
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.route("**/*.css",route=>route.abort());
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
});

test('Page Playwright Test', async ({page})=>{
  
    await page.goto("https://www.google.co.in/");
});

test('Page Playwright Test annotation', async ({page})=>{
  
    await page.goto("https://playwright.dev/docs/intro");
    console.log(await page.title());
    await expect(page).toHaveTitle("Installation | Playwright")
});

test('Page Playwright Test Invalid User', async ({page})=>{
    
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
        console.log(await page.title());
        await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy")
        
        //css-  //type and fill
        await page.locator("[name='username']").fill("rahulshettyacademyy");
        await page.locator("[name='password']").fill("learning");
        await page.locator("[name='signin']").click();
        //wait until this locator shown up page
        console.log(await page.locator("[style*='block']").textContent());
        await expect(page.locator("[style*='block']")).toContainText("Incorrect");

});

test('Page Playwright Test Valid User', async ({browser})=>{
  
    const context = await browser.newContext();
    const page = await context.newPage();

    const userName = page.locator("[name='username']");
    const password = page.locator("[name='password']");
    const signBtn = page.locator("[name='signin']");
    const cardTitles =page.locator(".card-body a");

    await page.route("**/*.css",route=>route.abort());
    await page.route("**/*.{jpg,png,jpeg}",route=>route.abort());

    page.on('request', request=> console.log(request.url()));
    page.on('response', response=> console.log(response.url(),response.status()));

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy")
    //css-  //type and fill
    await userName.fill("");
    await userName.fill("rahulshettyacademy");

    await password.fill("");
    await password.fill("learning");

    await signBtn.click();

    // console.log(await cardTitles.first().textContent());
    // console.log(await cardTitles.nth(1).textContent());

    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);


});

