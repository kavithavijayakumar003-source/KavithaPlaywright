
test("locators-Xpath", async ({ page }) => {
  await page.goto("https://selectorshub.com/xpath-practice-page/");
   // xpath
  // basic xpath
  await page.locator('//input[@placeholder="Enter email"]').click();
  // using contains method
  await page.locator('//input[contains(@id,"shub")]').fill("priya");
  await page.locator('//input[starts-with(@id,"shub")]').fill("PriyaThiru");

  // xpath using text
  await page.locator("//button[text()='Submit']").click();

  // xpath using contains text
  await page.locator("//a[contains(text(),' SelectorsHub You')]").click();

  // xpath using normalize-space()
  //h1[normalize-space(text())="Automation Testing Practice"] 

  // use position
  await page
    .locator('//input[@class="selectors-input jsSelector"]')
    .first()
    .fill("username", { force: true });
  await page
    .locator('//input[@class="selectors-input jsSelector"]')
    .last()
    .fill("password1", { force: true });
  await page.waitForTimeout(3000);

  await page
    .locator('(//input[@class="selectors-input jsSelector"])[2]')
    .fill("password2", { force: true });

  // in build methods
});