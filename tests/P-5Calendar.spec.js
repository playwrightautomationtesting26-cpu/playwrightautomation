const{test,expect} = require('@playwright/test');

test("Calendar validation", async({page})=> {

    const monthNumber = "06";
    const date = "15";
    const year = "2027";
    const expResult = [monthNumber,date,year];

    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    
    await page.locator(".react-date-picker__calendar-button").click();
    await page.locator(".react-calendar__navigation__label__labelText").click();
    await page.locator(".react-calendar__navigation__label__labelText").click();
    await page.getByText(year).click();
    await page.locator(".react-calendar__year-view__months__month").nth(Number(monthNumber)-1).click();
    await page.locator("//abbr[(text()='"+date+"')]").click();

    console.log("expected Result: " + expResult)

    const input = await page.locator(".react-date-picker__inputGroup");
    const countRes = await input.locator("input").count();
    console.log(countRes);
    for(let i=0; i<countRes; i++){
       const values = await countRes[i].getAttribute('value');
       console.log(values);
       expect(values.toEuqal(expResult[i]));
    }

    await page.pause();








});