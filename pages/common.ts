import{Page} from '@playwright/test'
import { loginLocators } from '../locators/loginLocators';


export class LoginPage{
    page:Page;

    constructor(page:Page)
    {
        this.page= page; 
    }
    
        async login()
        {
             await this.page.goto(process.env.testurl as string);
                 await this.page.locator(loginLocators.username).fill(process.env.username as string);
                  await this.page.locator(loginLocators.password).fill(process.env.password as string);
                     await this.page.locator(loginLocators.loginBtn).click();

        }

}   