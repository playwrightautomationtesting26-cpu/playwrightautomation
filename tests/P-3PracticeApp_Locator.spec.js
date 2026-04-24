import { test, expect } from '@playwright/test';

test('Playwright special locators', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    console.log(await page.title());
    await expect(page).toHaveTitle("ProtoCommerce");
    //wait until this locator shown up page
    await page.getByLabel("Check me out if you Love IceCreams!").check();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Male");
    await page.locator("[name='email']").fill("amitava18testing@gmail.com");
    await page.getByPlaceholder("Password").fill("Amit@2010");
    await page.getByRole("button", { name: 'Submit' }).click();

    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    await page.getByRole("link", { name: 'Shop' }).click();
    //await page.getByRole("link",{name:'Home'}).click();
    await page.locator("app-card").filter({ hasText: 'Nokia Edge' }).getByRole("button").click();
    console.log("Product selected successfully");
    








});

