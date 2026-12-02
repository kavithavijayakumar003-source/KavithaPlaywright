import {test,expect} from '@playwright/test'
import { LoginPage } from './loginpage'

test("logincheck",async({page})=>{

const obj = new LoginPage(page);
await obj.navigate("https://www.saucedemo.com/");
await obj.login("kavi9840", "Omsai@1234");
await obj.assertion();

});
