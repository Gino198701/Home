const { test, expect } = require("@playwright/test");

test("navigate to test cases page", async ({ page }) => {

await page.goto("https://automationexercise.com");

await page.locator("//a[contains(text(),' Products')]").click();

await expect(page).toHaveURL("https://automationexercise.com/products");

const productList = await page.locator("//div/p").allTextContents();
const results = productList.filter((_, index) => index % 2 === 0).slice(1,-1); // Get only product names, excluding first and last items
console.log("Product Names:", results);

await page.locator("//a[@href='/product_details/1']").click();


const productName= await page.locator("//h2[contains(text(), 'Blue Top')]").textContent();
const productCategory= await page.locator("//p[contains(text(), 'Category: Women > Tops')]").textContent();
const productAvailability =await page.locator('text=Availability: In Stock').textContent();
const productCondition =await page.locator('text=Condition: New').textContent();
const productBrand =await page.locator('text=Brand: Polo').textContent();
const productDetails= [productName, productCategory, productAvailability, productCondition, productBrand];
console.log("Product Details:", productDetails);





});