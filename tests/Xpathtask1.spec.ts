import { test, expect } from '@playwright/test';

test.only('Implement all the XPath types', async ({ page }) => {

    await page.goto('https://selectorshub.com/xpath-practice-page/');

    // 1. Basic XPath
    // Syntax: //tag[@attribute="value"]
    const email = page.locator('//input[@title="Email"]');
    await email.fill('Divya@gmail.com');

    // 2. Contains XPath
    // Syntax: //tag[contains(@attribute, "value")]
    const password = page.locator('//input[contains(@title, "Pass")]');
    await password.fill('Divya@123');

    // 3. Starts-with XPath
    // Syntax: //tag[starts-with(@attribute, "value")]
    const company = page.locator('//input[starts-with(@name, "com")]').first();
    await company.fill('CTS');

    // 4. XPath using nth()
    const phone = page.locator('//input[@placeholder="Enter your mobile number"]').nth(0);
    await phone.fill('123456789');

    // 5. XPath using text()
    // Locate the Country label
    const countryLabel = page.locator('//label[text()="Country"]');
    await expect(countryLabel).toBeVisible();

    // Locate the country input separately
    const countryInput = page.locator('//input[@placeholder="Country"]');
    await countryInput.fill('India');

    // 6. XPath using text() to locate a button
    const submit = page.locator('//button[text()="Submit"]');
    await submit.click();

});