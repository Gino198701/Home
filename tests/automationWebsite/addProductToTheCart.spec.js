const { test, expect } = require("@playwright/test");

test("navigate to test cases page", async ({ page }) => {

await page.goto("https://automationexercise.com");

  let title = await page.title();
  console.log("Page Title:", title);

await page.locator("//a[contains(text(),' Products')]").click();

await expect(page).toHaveURL("https://automationexercise.com/products");

const productNumber2 = await page.locator("(//div[@class='product-image-wrapper'])[2]");
//await page.pause();
await productNumber2.hover();
const addToCartButton = productNumber2.getByText('Add to cart').nth(1);
await addToCartButton.click();

await page.getByRole('button', { name: 'Continue Shopping' }).click();

await page.locator("//a[contains(text(),' Cart')]").click();


const itemPrice= await page.locator("//td[@class='cart_price']/p").textContent('Rs. 400');
const itemQuantity= await page.locator("//td[@class='cart_quantity']/button").textContent('1');
const itemTotal = await page.locator("//td[@class='cart_total']/p").textContent('Rs. 400');
const cartDetails=  [itemPrice, itemQuantity, itemTotal];
console.log("Cart Details:", cartDetails);









});