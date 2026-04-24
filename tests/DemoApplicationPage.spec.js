const { test, expect } = require('@playwright/test');
const { POManager } = require('../pageobjects/POManager');

test.skip('Demo Open Cart Home Page', async ({ browser }) => {

  const context = await browser.newContext();
  const page = await context.newPage();

  const poManager = new POManager(page);

  const demoOpenCartHomePage = poManager.getDemoOpenCartHomePage();

  //await page.goto('https://demo.opencart.com/');
  await page.goto('https://www.spicejet.com/')
  console.log("Page Title: " + await page.title());
  await expect(page).toHaveTitle('SpiceJet - Flight Booking for Domestic and International, Cheap Air Tickets');

  await page.waitForLoadState('load');


  demoOpenCartHomePage.MouseHoverFunction();
})

test.skip('Mouse Right Click/Context Click Action page', async ({ browser }) => {

  const context = await browser.newContext();
  const page = await context.newPage();

  const poManager = new POManager(page);

  const demoApplicationPage = poManager.getDemoApplicationPage();

  await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html');
  console.log("Page Title: " + await page.title());
  await expect(page).toHaveTitle('jQuery contextMenu (2.x)');

  await page.waitForLoadState('networkidle');


  demoApplicationPage.Mouse_Right_Click_OR_Context_Click_Action();
})

test.skip('Mouse Hover Action page', async ({ browser }) => {

  const context = await browser.newContext();
  const page = await context.newPage();

  const poManager = new POManager(page);

  const demoApplicationPage = poManager.getDemoApplicationPage();

  await page.goto('https://testautomationpractice.blogspot.com/#');
  console.log("Page Title: " + await page.title());
  await expect(page).toHaveTitle('Automation Testing Practice');

  await page.waitForLoadState('networkidle');

  await demoApplicationPage.MouseHoverFunction();
  //await demoApplicationPage.Mouse_Right_Click_OR_Context_Click_Action();
  //await demoApplicationPage.Mouse_Double_Click_Action();
  //await demoApplicationPage.Mouse_Drag_And_Drop_Action();
  //await demoApplicationPage.Simple_Alert_With_OK();
  // await demoApplicationPage.Confirmation_Alert_With_OK();
  await demoApplicationPage.Prompt_Alert_With_OK()

})

test.skip('Frames - Web Automation Test', async ({ browser }) => {

  const context = await browser.newContext();
  const page = await context.newPage();

  const poManager = new POManager(page);

  const demoApplicationPage = poManager.getDemoApplicationPage();

  await page.goto('https://ui.vision/demo/webtest/frames/');
  console.log("Page Title: " + await page.title());
  await expect(page).toHaveTitle('Frames - Web Automation Test');

  await page.waitForLoadState('networkidle');

  await demoApplicationPage.Handle_Inner_Nested_Frame_Test()

})

test.skip(' Handle Multiple Pages/Windows | Browser Context |', async ({ browser }) => {

  const context = await browser.newContext();
  const page1 = await context.newPage();
  const page2 = await context.newPage();

  const allPages = context.pages();
  console.log('No of pagese created: ', allPages.length);

  const poManager = new POManager(page1);

  const demoApplicationPage = poManager.getDemoApplicationPage();

  await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  console.log("Page Title: " + await page1.title());
  await expect(page1).toHaveTitle('OrangeHRM');

  await page2.goto('https://www.orangehrm.com/');
  console.log("Page Title: " + await page2.title());
  await expect(page2).toHaveTitle('Human Resources Management Software | OrangeHRM HR Software ');

  await page1.waitForLoadState('networkidle');

  await demoApplicationPage.Handle_Multiple_Pages_Test()

})

test.skip(' Handle Multiple Pages OR Windows | Browser Context |', async ({ browser }) => {

  const context = await browser.newContext();
  const page = await context.newPage();

  const poManager = new POManager(page);

  const demoApplicationPage = poManager.getDemoApplicationPage();

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  console.log("Page Title: " + await page.title());
  await expect(page).toHaveTitle('OrangeHRM');

  await page.waitForLoadState('networkidle');

  const pagePromise = context.waitForEvent('page');
  await page.locator("//a[normalize-space()='OrangeHRM, Inc']").click();

  const newPage = await pagePromise;
  console.log("Page Title: " + await newPage.title());
  await expect(newPage).toHaveTitle('Human Resources Management Software | OrangeHRM HR Software ');

  await page.pause();

  await demoApplicationPage.Handle_Multiple_Pages_Test()

})

test.skip('Playwright with Javascript | Assertions', async ({ browser }) => {

  const context = await browser.newContext();
  const page = await context.newPage();

  const poManager = new POManager(page);

  const demoApplicationPage = poManager.getDemoApplicationPage();

  await page.goto('https://demo.nopcommerce.com/register?returnUrl=%2F');

  //10)	expect(page).toHaveURL()                              Page has URL
  await expect(page).toHaveURL('https://demo.nopcommerce.com/register?returnUrl=%2F');


  //9)	expect(page).toHaveTitle()                            Page has title
  console.log("Page Title: " + await page.title());
  await expect(page).toHaveTitle('nopCommerce demo store. Register');


  //8	expect(locator).toHaveValue()            Input element has value
 const EmailInputBox =  await page.locator('#Email');
 await EmailInputBox.fill('test@demo.com');
 await expect(EmailInputBox).toHaveValue('test@demo.com');


  // 7)	expect(locator).toHaveText()             Element matches text   // Check Full text
  await expect(await page.locator('.page-title h1')).toHaveText('Register');


  // 4)	expect(locator).toContainText()         Element contains text   // Check Partial text
 await expect(await page.locator('.page-title h1')).toHaveText('Reg');

  //6	expect(locator).toHaveCount()          Dropdown List of elements has given length
  const CustomerCurrencyOption = await page.locator('#customerCurrency option');
  await expect(CustomerCurrencyOption).toHaveCount(2);

  //5)	expect(locator).toHaveAttribute()              Element has attribute
  const RegisterButton = await page.locator('#register-button')
  await expect(RegisterButton).toHaveAttribute('type','submit');

 //3)	expect(locator).toBeVisible()                        Element is visible
  const LogoElement = await page.locator('.header-logo');
  await expect(LogoElement).toBeVisible();


  await page.waitForLoadState('networkidle');



})

test('Hard Assertions vs Soft Assertions', async ({ browser }) => {

  const context = await browser.newContext();
  const page = await context.newPage();

  const poManager = new POManager(page);

  const demoApplicationPage = poManager.getDemoApplicationPage();

  await page.goto('https://demo.nopcommerce.com/register?returnUrl=%2F');

  //Hard Assertions
  //10)	expect(page).toHaveURL()                              Page has URL
  await expect(page).toHaveURL('https://demo.nopcommerce.com/register?returnUrl=%2F');
  //9)	expect(page).toHaveTitle()                            Page has title
  console.log("Page Title: " + await page.title());
  await expect(page).toHaveTitle('nopCommerce demo store. Register');
//   //8	expect(locator).toHaveValue()            Input element has value
//  const EmailInputBox =  await page.locator('#Email');
//  await EmailInputBox.fill('test@demo.com');
//  await expect(EmailInputBox).toHaveValue('test@demo.com');
//   // 7)	expect(locator).toHaveText()             Element matches text   // Check Full text
//   await expect(await page.locator('.page-title h1')).toHaveText('Register');


//Soft Assertions
  // 4)	expect(locator).toContainText()         Element contains text   // Check Partial text
 await expect.soft(await page.locator('.page-title h1')).toHaveText('yty');

  //6	expect(locator).toHaveCount()          Dropdown List of elements has given length
  const CustomerCurrencyOption = await page.locator('#customerCurrency option');
  await expect.soft(CustomerCurrencyOption).toHaveCount(2);

  //5)	expect(locator).toHaveAttribute()              Element has attribute
  const RegisterButton = await page.locator('#register-button')
  await expect.soft(RegisterButton).toHaveAttribute('type','submit');

 //3)	expect(locator).toBeVisible()                        Element is visible
  const LogoElement = await page.locator('.header-logo');
  await expect.soft(LogoElement).toBeVisible();


  await page.waitForLoadState('networkidle');



})

