import {test } from "@playwright/test";

test("check login Page", async({page}) => 
    {
  //  await page.goto("https://testautomationpractice.blogspot.com/")

//await page.locator("#name").fill("kavitha");
//await page.locator("#email").fill("kavi9840");
//await page.locator('[placeholder="Enter Phone"]').fill("9884474159") ;
//await page.locator("#textarea").fill("penatagon apartment");

//xpath
//await page.locator('//input[@id = "male"]')

// locators
//getbyPlaceholder

//await page.getByPlaceholder("Enter Name").fill("haritha");

//getbylabel

//await page.getByLabel("Address:").fill("HIG 1020, PENATGON")
await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
await page.waitForTimeout(2000);

await page.getByLabel("Email Address:").fill("mileon.gmail.com");
await page.waitForTimeout(2000);

await page.getByLabel("Your Age:").fill("66");
await page.waitForTimeout(2000);

//getbyalttext(image)
// returns true or false, so whenever it returns something store variable
const logo = await page.getByAltText("logo image").isVisible();
console.log(logo);

await page.getByTestId("edit-profile-btn").click();
await page.getByTestId("nav-home").click();






    }

)







