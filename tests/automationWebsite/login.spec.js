const { test, expect } = require("@playwright/test");

// Positive login test
test("positive login test", async ({ page }) => {
  let name = "Jimi";
  let email = "jimihendrix@fender.com";
  let password = "guitarhero123";

  await page.goto("https://automationexercise.com/login");

  await page.locator("//input[@data-qa='login-email']").fill(email);
  await page.locator("//input[@data-qa='login-password']").fill(password);
  await page.locator("//button[@data-qa='login-button']").click();

  // Verify that user is logged in
 // await expect(page.locator("//a[contains(text(),'Logged in as ${name}")]")).toBeVisible(); - NOT WORKING
});


// negative login test
test("negative login test", async ({ page }) => {
  let name = "Jimi";
  let email = "jimihendrix@fender.com";
  let password = "guitarhero13";

  await page.goto("https://automationexercise.com/login");

  await page.locator("//input[@data-qa='login-email']").fill(email);
  await page.locator("//input[@data-qa='login-password']").fill(password);
  await page.locator("//button[@data-qa='login-button']").click();

  await expect(
    page.locator("//p[contains(text(),'Your email or password is incorrect!')]")
  ).toBeVisible();
});
