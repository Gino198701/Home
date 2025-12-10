const { test, expect } = require("@playwright/test");

test("search for a product", async ({ page }) => {
  await page.goto("https://automationexercise.com");

  let title = await page.title();
  console.log("Page Title:", title);

  await page.locator("//a[contains(text(),' Products')]").click();
  await expect(page).toHaveTitle("Automation Exercise - All Products");

  let productName = "Summer White Top";
  await page.locator("//input[@name='search']").fill(productName);
  await page.locator("//button[@id='submit_search']").click();

  await expect(page.locator("//h2[@class='title text-center']")).toHaveText(
    "Searched Products"
  );

  const item = page.getByText("Summer White Top").nth(1);
  await expect(item).toHaveText("Summer White Top");
});
