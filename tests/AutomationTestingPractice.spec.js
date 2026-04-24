const { test, expect } = require('@playwright/test');
const { POManager } = require('../pageobjects/POManager');

test('Automation Testing Practice ', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    const poManager = new POManager(page);

    const automationTestingPracticeHomePage = poManager.getAutomationTestingPracticeHomePage()

    await page.goto('https://testautomationpractice.blogspot.com/');
    console.log("Page Title: " + await page.title());
    await expect(page).toHaveTitle('Automation Testing Practice');

    await page.waitForLoadState('networkidle');

    await automationTestingPracticeHomePage.HometabTitlevalidation();
    //await automationTestingPracticeHomePage.GUIElementsValidations();
    //await automationTestingPracticeHomePage.Calendar_Date_Picker1Valition();
    // await automationTestingPracticeHomePage.Calendar_Date_Picker2Valition();
    //await automationTestingPracticeHomePage.Calendar_Date_Picker3Valition();


    //await automationTestingPracticeHomePage.Pagination_Web_Table();
    await automationTestingPracticeHomePage.Static_Web_Table();
    await automationTestingPracticeHomePage.Mouse_Hover();








    //const automationTestingPracticeUdemyCoursesPage = poManager.getautomationTestingPracticeUdemyCoursesPage()
    //await automationTestingPracticeUdemyCoursesPage.HometabTitlevalidation();



});