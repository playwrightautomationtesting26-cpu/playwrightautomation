const{ test, expect } = require('@playwright/test');


class AutomationTestingPracticeUdemyCoursesPage{

    constructor(page)
    {
        this.page = page;
        this.UdemyCourses_Link =  page.getByRole('listitem').getByRole("link", { name: 'Udemy Courses' });
        this.Title_Locator = page.locator('title').first();
       

    }
 
    async UdemyCoursestabTitlevalidation(){
        console.log('User click on Udemy Courses tab');
        await this.UdemyCourses_Link.click();
        const title = await this.Title_Locator.textContent();
        console.log("Udemy Courses title of the page: " + title);
        await expect(this.page).toHaveTitle('SDET-QA: Udemy Courses');
        console.log('User click on Udemy Courses tab successfully');
    }

}

module.exports = { AutomationTestingPracticeUdemyCoursesPage };