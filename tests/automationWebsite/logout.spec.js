const { test, expect } = require("@playwright/test");

// Positive login test and logout test
test("positive login test and logout test", async ({ page }) => {


  let email = "jimihendrix@fender.com";
  let password = "guitarhero123";

  await page.goto("https://automationexercise.com/login");

  await page.locator("//input[@data-qa='login-email']").fill(email);
  await page.locator("//input[@data-qa='login-password']").fill(password);
  await page.locator("//button[@data-qa='login-button']").click();

  await page.locator("//a[@href='/logout']").click();

    // Verify that user is logged out
    await expect(page).toHaveURL("https://automationexercise.com/login");
    





});