import{test} from '@playwright/test'
import { LoginPage } from '../pages/common';


test('to check login verification', async ({page})=>{
   // await page.goto('https://www.saucedemo.com/');

   //Creating an object to call the function
    const loginObj = new LoginPage(page);
    await loginObj.login();
});