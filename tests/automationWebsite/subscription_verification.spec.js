const { test, expect } = require("@playwright/test");

test("subscription verification", async ({ page }) => {
  await page.goto("https://automationexercise.com");

  let title = await page.title();
  console.log("Page Title:", title);

  const emailField = page.locator("//input[@id='susbscribe_email']");
  await emailField.scrollIntoViewIfNeeded();
  await emailField.click();
  await emailField.fill("jimi@fender.com");
  await page.locator("//button[@id='subscribe']").click();

  await expect(page.locator("//div[@class='alert-success alert']")).toHaveText(
    "You have been successfully subscribed!"
  );
});

test("subscription verification in cart page", async ({ page }) => {
  await page.goto("https://automationexercise.com");

  let title = await page.title();
  console.log("Page Title:", title);

  await page.locator("//a[contains(text(),' Cart')]").click();

  const emailField = page.locator("//input[@id='susbscribe_email']");
  await emailField.scrollIntoViewIfNeeded();
  await emailField.click();
  await emailField.fill("jimi@fender.com");
  await page.locator("//button[@id='subscribe']").click();

  await expect(page.locator("//div[@class='alert-success alert']")).toHaveText(
    "You have been successfully subscribed!"
  );
});
