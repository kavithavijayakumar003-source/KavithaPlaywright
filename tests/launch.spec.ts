import { chromium } from "@playwright/test";

const browser = await chromium.launch({
    headless: false
});

const page = await browser.newPage();

await page.goto("https://www.google.com");