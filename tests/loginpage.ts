import {Locator, Page, expect } from '@playwright/test'

export class LoginPage {
    UserName: Locator;
    Password: Locator;
    Login: Locator;
    Page: Page;

    constructor (Page : Page) {
 this.Page = Page;
 this.UserName = Page.locator("#user-name");
 this.Password = Page.locator("#password");
 this.Login = Page.locator("#login-button");

    }

 async navigate (URL: string){
    await this.Page.goto(URL)
 
 }

 async login(username: string, Password: string){
    await this.UserName.fill(username);
    await this.Password.fill(Password);
    await this.Login.click();
 }


 async assertion(){
    await expect(this.Page).toHaveURL("https://www.saucedemo.com/");


 }
}