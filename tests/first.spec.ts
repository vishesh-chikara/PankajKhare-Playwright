import{test, expect} from '@playwright/test'

test('has title', async({page})=>
{
   await page.goto("https://playwright.dev/java/");

   //expect a title "to contain" a substring
   await expect(page).toHaveTitle(/Fast and reliable end-to-end testing for modern web apps | Playwright Java/);

        //print the name of title in oputput
    let title : string = await page.title();
    console.log("Title of this page is :" , title);
}
)

test('click on link get started', async ({page})=> 
{
     await page.goto('https://playwright.dev/java/');

     // Click the get stated link
     await page.getByRole('link', {name :'Get started'}).click();

    //Expected to have the heading with the name of installation 
     await expect (page.getByRole('heading', {name : 'Installation'})).toBeVisible
}
 );

 test('test facebook page', async ({page})=>
 {
    await page.goto('https://www.facebook.com/');
    await page.reload();
    await page.locator('//input[@name="email"]').fill("vish@gmail.com");
    await page.locator('//input[@name="pass"]').fill("123vish");
    await page.locator('//span[text()="Log in"]').click();
    await page.close();
 }
);

test('to test checkboxes', async({page})=>
{
    await page.goto("https://the-internet.herokuapp.com/checkboxes");
    await page.locator('//input[@type="checkbox"]').nth(0).check();
});

test('to test dropdown', async ({page})=>
{
   await page.goto("https://the-internet.herokuapp.com/dropdown");
   const dd = page.locator('//select[@id="dropdown"]');
     await dd.selectOption({label: 'Option 2'});
    //await dd.selectOption({value : '2'});
    // await dd.selectOption({index : 2});
}
);

test('forward & backward' , async({page})=>
{
    await page.goto("https://playwright.dev/java/");
    await page.reload();
    await page.getByRole('link', {name :'Get started'}).click();
    //await page.locator('//a[text()="Get Started"]').click();
    await page.goBack();
    await page.goForward();
});

test('check double click', async({page})=>
{
    await page.goto("https://demoqa.com/buttons");
    await page.getByText('Double Click Me').dblclick();

    const msg = page.locator('#doubleClickMessage');
    await expect(msg).toHaveText('You have done a double click');
});


test('mouse hover', async({page})=>
{
    await page.goto("https://playwright.dev/java/");
    await page.locator('//a[text()="Java"]').nth(0).hover();

});


test('to drag and drop', async({page})=>
{
    await page.goto("https://the-internet.herokuapp.com/drag_and_drop");
    const source = page.locator('#column-a');
      const target =  page.locator('#column-b');
         await source.dragTo(target);
});

test('press keyboard', async ({page})=>
{
    await page.goto("https://www.saucedemo.com/");
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').press('Enter');
    //verification point
    await expect(page).toHaveURL(/inventory/);
    await page.close();
});

test('upload a file',async ({page})=>
{
    await page.goto("https://the-internet.herokuapp.com/upload");
    await page.locator('#file-upload').setInputFiles("files/file.pdf");
    await page.locator('#file-submit').click();
    await expect(page.locator('h3')).toHaveText('File Uploaded!');

});

test('focus and blur', async({page})=>
{
    await page.goto("https://www.saucedemo.com/");
    const input = page.locator('#user-name');
    await input.focus();
    await input.blur();
});

test('scrolling', async({page})=>
{
   await page.goto("https://the-internet.herokuapp.com/large");
    const element = page.locator('text=50.50');
    await element.scrollIntoViewIfNeeded();
    //element.click();
      
});

test('To valodate the text inside frames', async({page})=> 
{
    await page.goto("https://demoqa.com/frames");
      const frame = page.frameLocator('#frame1');
        const heading = frame.locator('#sampleHeading');
          await expect(heading).toHaveText('This is a sample page');
});

test('test different browser window',async({page , context})=>
{
    await page.goto("https://demoqa.com/browser-windows");
         const[newWin] =await Promise.all
                ([
                    context.waitForEvent('page'),
                    page.locator('#windowButton').click()
                ]);
          await expect(newWin.locator('#sampleHeading')).toHaveText('This is a sample page'); 
                     newWin.close();
                     await page.close();
});

test('to check length of window',async({page , context})=>
{
    await page.goto("https://demoqa.com/browser-windows");
    const win = context.pages();
    console.log("total tabs : " + win.length);
    for(const p of win)
    {
        console.log(await p.title());
        console.log(await p.url());
    }
});

test('to click ok on alert', async({page, context})=>
{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
        page.on('dialog', async dialog =>
        {
                console.log(dialog.message());
                await dialog.accept();
        });
        await page.locator('//button[text()="Click for JS Alert"]').click();
});


test('to dismiss(cancel) the alert', async({page, context})=>
{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
        page.on('dialog', async dialog =>
        {
                console.log(dialog.message());
                await dialog.dismiss();
        });
        await page.locator('//button[text()="Click for JS Confirm"]').click();
});


test('Click and enter on JS Prompt', async({page, context})=>
{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
        page.on('dialog', async dialog =>
        {
                console.log(dialog.message());
                await dialog.accept('Hi Prompt');
        });
        await page.locator('//button[text()="Click for JS Prompt"]').click();
});

test('select first and last item by locator', async ({page})=>
{
    await page.goto("https://www.saucedemo.com/");
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await page.locator('//div[@class="inventory_item_name "]//..').first().click();
    page.goBack();
    await page.locator('//div[@class="inventory_item_name "]//..').last().click();
    
});

test('take a screenshot', async({page})=>
{
     await page.goto("https://www.saucedemo.com/");
        await page.screenshot({
             path : 'demo.png'
    })
});

test('take a screenshot of particular element', async({page})=>
{
     await page.goto("https://www.saucedemo.com/");
        await page.locator('//div[@class="login_logo"]').screenshot({
             path : 'logo.png'
    })
});