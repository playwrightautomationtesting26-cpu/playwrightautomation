const { expect } = require('@playwright/test');


class AutomationTestingPracticeHomePage {

    constructor(page) {
        this.page = page;
        //this.Home_Link =  page.getByRole('listitem').getByRole("link", {name: 'Home'});
        this.Home_Link = page.getByRole('link', { name: 'Home' });
        this.Name_Input = page.getByPlaceholder('Enter Name');
        this.Email_Input = page.getByPlaceholder('Enter EMail');
        this.Phone_Input = page.getByPlaceholder('Enter Phone');
        // this.Gender_Male = page.getByLabel('radio', { name: 'Male' });
        this.Gender_Male = page.locator("text='Male'");
        //this.Days_Sunday = page.getByLabel('checkbox', { name: 'Sunday' });
        this.Days_Sunday = page.locator("text='Sunday'");
        this.Country_DD = page.getByLabel('Country:');
        this.DatePickerField = page.locator("[name = 'SelectedDate']");
        this.YearValue = page.getByLabel('Select year');
        this.Datepicker_Year = page.locator('.ui-datepicker-year');
        this.MonthValue = page.getByLabel('Select month');
        this.Datepicker_Month = page.locator('.ui-datepicker-month');
        this.Start_Date = page.getByPlaceholder('Start Date');
        this.End_Date = page.getByPlaceholder('End Date');
        this.Datepicker_1 = page.locator('.hasDatepicker');
        this.Table = page.locator('table tbody tr td');
        this.Mouse_Hover_Tab = page.getByRole('button',{name:'Point Me'});
        this.Mouse_Hover_Laptop = page.locator("text='Laptops'");
     

    }

    async HometabTitlevalidation() {
        console.log('User is on Home tab');
        const HomeTextContent = await this.Home_Link.first().textContent();
        console.log("Home text content: " + HomeTextContent);
        await expect(this.Home_Link.first()).toHaveText('Home');
        console.log('Home tab Title validation successfully completed');
    }

    async GUIElementsValidations() {
        console.log('User enter GUI Elements information')
        await this.Name_Input.fill("");
        await this.Name_Input.fill('Amitava Chakraborty');

        await this.Email_Input.fill("");
        await this.Email_Input.fill('Amitava2testing@gmail.com');

        await this.Phone_Input.fill("");
        await this.Phone_Input.fill('9876543210');

        await this.Gender_Male.click();
        //await this.Gender_Male.first().click();

        await this.Days_Sunday.check();

        await this.page.getByLabel('Country:').selectOption('India');
        //await this.Country_DD.selectOption("India");

        console.log('User enter GUI Elements information successfully');

    }

    async Calendar_Date_Picker1Valition() {
        console.log('User click on Date Picker 1 option');

        await this.Datepicker_1.first().click();
        await this.Datepicker_1.first().fill("");
        await this.Datepicker_1.first().fill('18/9/2001');

        console.log('User selected Date Picker 1 option successfully');

    }

    async Calendar_Date_Picker2Valition() {
        console.log('User click on Date Picker 2 option');
        const mm = '9';
        const dd = '11';
        const yy = '2017';
        const expected_Date = [dd, mm, yy];

        await this.DatePickerField.click();
        //await this.Datepicker_Year.click();
        await this.page.getByLabel('Select year').selectOption(yy);

        await this.Datepicker_Month.click();
        await this.page.getByLabel('Select month').selectOption(mm);
        // await this.MonthValue.selectOption(mm);

        await this.page.locator(".ui-datepicker-calendar tbody tr td a[data-date='" + dd + "']").click();

        console.log('User selected Date Picker 2 option successfully');
        console.log(expected_Date);



    }

    async Calendar_Date_Picker3Valition() {
        console.log('User satrted Date Picker 3: (Select a Date Range)');

        await this.Start_Date.click();
        await this.Start_Date.fill("");
        await this.Start_Date.fill('11-9-2001');

        await this.End_Date.click();
        await this.End_Date.fill("");
        await this.End_Date.fill('12-10-2002');

        console.log('User Ended Date Picker 3: (Select a Date Range)');

    }

    async Pagination_Web_Table() {
        console.log(' User is on Pagination Web Table');
        const table = await this.page.locator('#productTable');

        // 1) Total number of Rows and Columns
        const Columns = await table.locator('thead tr th');
        console.log('Number of Columns: ', await Columns.count());

        const Rows = await table.locator('tbody tr');
        console.log('Number of Rows: ', await Rows.count());

        // 2) Select checkbox for product 4
        // const matchedRows = this.Rows.filter({
        //     has: this.page.locator('td'),
        //     hasText: 'Smartwatch'
        // })
        // this.matchedRows.locator('input').check();
        // await this.page.pause();

        //3) Select multiple products by re-usable function 
        //await this.selectProducts(Rows, 'Tablet');
        //await this.selectProducts(Rows, 'Laptop');
        //await this.page.pause();


        //4) Print all the products details using loop
        // for (let i = 0; i < await Rows.count(); i++) {

        //     const Row = Rows.nth(i);
        //     const cell = Row.locator('td');

        //     for (let j = 0; j < await cell.count() - 1; j++) {
        //         console.log(await cell.nth(j).textContent());
        //     }
        // }

        //5) Read data from all the pages in the Table
        const pages = await this.page.locator('.pagination li a');
        console.log('Number of pages in the Table: ', await pages.count());
        for (let p = 0; p < await pages.count(); p++) {
            if (p > 0) {
                await pages.nth(p).click();
            }

            for (let i = 0; i < await Rows.count(); i++) {
                const Row = Rows.nth(i);
                const cell = Row.locator('td');
                for (let j = 0; j < await cell.count() - 1; j++) {
                    console.log(await cell.nth(j).textContent());
                }
            }
            await this.page.pause();
        }

        console.log('User selcted data on Pagination Web Table');

    }

    async selectProducts(Rows, name) {
        const matchedRows = await Rows.filter({
            has: this.page.locator('td'),
            hasText: name
        })
        await matchedRows.locator('input').check();

    }

    async Static_Web_Table() {

        console.log('User is on Static Web Table');
        const Table = await this.page.locator("[name='BookTable']");

        const Rows = Table.locator('tbody tr');
        console.log('Number of Rows: ', await Rows.count());

        const Columns = Table.locator('tbody th');
        console.log('Number of Columns: ', await Columns.count())

        for (let i = 0; i < await Rows.count(); i++) {
            const Row = await Rows.nth(i);
            const Cell = Row.locator('td');
            for (let j = 0; j < await Cell.count(); j++) {
                const CellText = await Cell.nth(j).textContent();
                console.log(CellText);
            }
        }
    
        expect(await Rows.filter({
            has: this.page.locator('td'),
            hasText:'Javascript'
        })).toBeTruthy();
    
        console.log('User selected Static Web Table data');
    }
    
    async Mouse_Hover(){
        console.log('User is on Mouse Hover feild')
        //await this.page.pause();
        await this.Mouse_Hover_Tab.first().hover();
        await this.Mouse_Hover_Laptop.first().click();

    
        console.log('Mouse Hover activity is completed')

    }

}

module.exports = { AutomationTestingPracticeHomePage };