const { expect } = require('@playwright/test');
const { url } = require('inspector');

class DemoApplicationPage {

    constructor(page) {
        this.page = page;
        this.Mouse_Hover_Desktops = page.locator("text='Desktops'");
        this.Mouse_Hover_Mac = page.locator("text='Mac (1)'");
        this.Mouse_Hover_Tab = page.getByRole('button', { name: 'Point Me' });
        this.Mouse_Hover_Laptop = page.locator("text='Laptops'");
        this.Mouse_Hover_SpiceClub = page.locator("text='SpiceClub'");
        this.Mouse_Hover_Benefits = page.locator("text='Benefits'");
        this.Right_Click_Me_Hover = page.getByText('right click me');
        this.Copy_Text_DBClick = page.getByRole('button', { name: 'Copy Text' });
        this.Field_Text = page.locator('#field2');
        this.SourceElemet = page.locator('#draggable');
        this.TargetElemet = page.locator('#droppable');
        this.Simple_Alert_Button = page.getByRole('button', { name: 'Simple Alert' });
        ////button[normalize-space()='Simple Alert'])[1];
        this.Confirmation_Alert_Button = page.getByRole('button', { name: 'Confirmation Alert' });
        this.Prompt_Alert_Button = page.getByRole('button', { name: 'Prompt Alert' });

    }

    async MouseHoverFunction() {
        console.log('User is on Mouse Hover feild')
        // await this.Mouse_Hover_Desktops.first().hover();
        // await this.Mouse_Hover_Mac.first().click();
        // await this.Mouse_Hover_SpiceClub.first().hover();
        // await this.Mouse_Hover_Benefits.first().click();

        await this.Mouse_Hover_Tab.first().hover();
        await this.Mouse_Hover_Laptop.first().click();
        await this.page.pause();
        console.log('Mouse Hover activity is completed')
    }

    async Mouse_Right_Click_OR_Context_Click_Action() {
        console.log(' User is on Mouse Right Click/Context Click Action page ');
        //await this.Right_Click_Me_Hover.first().click({ button: 'right' });
        await this.page.getByText('right click me').first().click({ button: 'right' });
        await this.page.pause();
        console.log(' Mouse Right Click/Context Click Action completed ');

    }

    async Mouse_Double_Click_Action() {
        console.log('User is on Mouse Double Click Action page');
        await this.Copy_Text_DBClick.dblclick();
        await this.page.pause();
        // await expect(this.Field_Text).toHaveText('Hello World!');
        console.log('Mouse Double Click Action  completed');
    }

    async Mouse_Drag_And_Drop_Action() {
        console.log('user is on Drag and Drop action page');
        // await this.SourceElemet.dragTo(this.TargetElemet);

        await this.SourceElemet.hover();
        await this.page.mouse.down();
        await this.TargetElemet.hover();
        await this.page.mouse.up();
        await this.page.pause();
        console.log('user is on Drag and Drop action compleed');

    }

    async Simple_Alert_With_OK() {
        console.log('Simple Alert test ');
        //Enabling dialog window handler
        this.page.on('dialog', async dialog => {
            expect(dialog.type()).toContain('alert');
            expect(dialog.message()).toContain('I am an alert box!');
            console.log("Alert message: ", dialog.message());
            await this.page.pause();
            await dialog.accept();
        })

        await this.Simple_Alert_Button.click();
        console.log('Simple Alert test completed');

        await this.page.wa

    }

    async Confirmation_Alert_With_OK() {
        console.log('Confirmation Alert test ');
        //Enabling dialog window handler
        this.page.on('dialog', async dialog => {
            expect(dialog.type()).toContain('confirm');
            expect(dialog.message()).toContain('Press a button!');
            console.log("Alert message: ", dialog.message());
            await this.page.pause();
            await dialog.accept(); // Close by using Ok button
            // await dialog.dismiss(); // Close by using Cancel button
        })

        await this.Confirmation_Alert_Button.click();
        console.log('Confirmation Alert test completed');
    }

    async Prompt_Alert_With_OK() {
        console.log('Prompt Alert test ');
        //Enabling dialog window handler
        this.page.on('dialog', async dialog => {
            expect(dialog.type()).toContain('prompt');
            expect(dialog.message()).toContain('Please enter your name:');
            console.log("Alert message: ", dialog.message());
            //expect(dialog.defaultValue().toContain('Harry Potter'));
            await this.page.pause();
            await dialog.accept('Amitava'); // Close by using Ok button
            // await dialog.dismiss(); // Close by using Cancel button
        })

        await this.Prompt_Alert_Button.click();
        await expect(this.page.locator('#demo')).toHaveText('Hello Amitava! How are you today?');
        console.log('Prompt Alert test completed');
    }

    async Frames_Web_Automation_Test() {
        console.log('User is on Frames - Web Automation Test');
        const allFrames = await this.page.frames();
        console.log('Number of Frames: ', allFrames.length);

        // Approach 1: Using name or url
        //const varName = await this.page.frame('name');
        // const Frame_1 = await this.page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_1.html' });
        // await Frame_1.fill("[name='mytext1']", 'Hello');

        // Approach 2: Using frameLocator
        // Locate element inside frame
        const Frame_1_Input = await this.page.frameLocator("[src='frame_1.html']").locator("[name='mytext1']");
        await Frame_1_Input.fill('John');

        console.log('User Frames - Web Automation Test completed ');

    }

    async Handle_Inner_Nested_Frame_Test() {
        console.log('User is on Handle Inner/Nested Frames Test page');
        const allFrames = await this.page.frames();
        console.log('Number of Frames: ', allFrames.length);

        // Approach 1: Using name or url
        const Frame_3 = await this.page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_3.html' });
        await Frame_3.locator("[name='mytext3']").fill('Welcome');

        //Nested Frame
        const childFrames = await Frame_3.childFrames();
        console.log('Number of Child Frames: ', childFrames.length);
        await childFrames[0].locator("//*[@id='i6']/div[3]/div").click();



        console.log('User Handle Inner/Nested Frames Test completed ');

    }

    async Handle_Multiple_Pages_Test() {
        console.log('User is on Handle Multiple Pages/Windows | Browser Context | page');







        console.log('User Handle Multiple Pages/Windows | Browser Context | page Test completed ');

    }

}

module.exports = { DemoApplicationPage };