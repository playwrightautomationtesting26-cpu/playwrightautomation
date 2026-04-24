const {test,expect} = require('@playwright/test');

test.describe.configure({mode:'parallel'});
//test.describe.configure({mode: 'serial'}); //one test is got failed, it will skip remaining test  
// if aany test is dependent to other then we will use serial mode

test.only(" Popup validations",  {tag: ['@e2e','@Web']},  async({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    
    // await page.goto("https://www.google.co.in/");
    // await page.goForward();
    // await page.goBack();
    await page.pause();
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    
    // Dialog/Popup-- listner
    page.on('dialog',dialog => dialog.accept());
    await page.locator("#confirmbtn").click();

    //Hover/ MouseHover
    await page.locator("#mousehover").hover();

    const framePage = await page.frameLocator("#courses-iframe");
    await framePage.locator("li a[href*='lifetime-access']:visible").click();
    const textCheck = await framePage.locator(".text h2").textContent();
    console.log(textCheck.split(" ")[1]);


    
});

test(" Screenshot",{tag:['@Web','@smoke']}, async({page})=>{
    
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    // Dialog/Popup-- listner
    page.on('dialog',dialog => dialog.accept());
    await page.locator("#confirmbtn").click();

    //Hover/ MouseHover
    await page.locator("#mousehover").hover();

    await page.screenshot({path: 'screenshot.png'});

    const framePage = page.frameLocator("#courses-iframe");
    await framePage.locator("li a[href*='lifetime-access']:visible").click();
    const textCheck = await framePage.locator(".text h2").textContent();
    console.log(textCheck.split(" ")[1]);
});

test(" Visual comparision screenshot test", {tag:['@Web','@smoke']}, async({page})=>{
    await page.goto("https://www.google.co.in/");
    expect(await page.screenshot()).toMatchSnapshot('landing.png');

});

