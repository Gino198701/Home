const { test, expect } = require("@playwright/test");

test("navigate to test cases page", async ({ page }) => {

await page.goto("https://automationexercise.com");

await page.locator("//a[contains(text(),' Test Cases')]").click();

await expect(page).toHaveURL("https://automationexercise.com/test_cases");










});