const { test, expect } = require('@playwright/test');


test('should register a new user successfully', async ({ page }) => {
  // Navigate to the registration page
  await page.goto('https://automationexercise.com/login');

  
  let name = "Jimi";
  let email= "jimihendrix@fender.com";
  let lastName = "Hendrix";
  let password="guitarhero123";

  // Fill in the registration form

  await page.locator("//input[@name='name']").fill(name);
  await page.locator("//input[@data-qa='signup-email']").fill(email);
  await page.locator("//button[@data-qa='signup-button']").click();
 

  await expect(page).toHaveURL("https://automationexercise.com/signup");
  await expect(page.locator("//b[.='Enter Account Information']")).toBeVisible();

  // select gender
  await page.locator("//input[@id='id_gender1']").click();

  //verification name and email fields
  await expect(page.locator("//input[@id='name']")).toHaveValue(name);
  await expect(page.locator("//input[@id='email']")).toHaveValue(email);
  await page.locator("//input[@id='password']").fill(password);

  // date of birth
  const dropDownDays = page.locator("//select[@id='days']");

  await dropDownDays.selectOption('10');

  const dropDownMonths = page.locator("//select[@id='months']");
  await dropDownMonths.selectOption('5');

  const dropDownYears = page.locator("//select[@id='years']");
  await dropDownYears.selectOption('1990');

  // address information

  await expect(page.locator("//b[.='Address Information']")).toBeVisible(); //verifying Address Information section is visible

  await page.locator("//input[@id='first_name']").fill(name);
  await page.locator("//input[@id='last_name']").fill(lastName);
  await page.locator("//input[@id='company']").fill("Fender");
  await page.locator("//input[@id='address1']").fill("123 Guitar St");
  await page.locator("//input[@id='address2']").fill("Music City");
  const countryDropDown = page.locator("//select[@id='country']");
  await countryDropDown.selectOption('United States');
  await page.locator("//input[@id='state']").fill("Illinois");
  await page.locator("//input[@id='city']").fill("Chicago");
  await page.locator("//input[@id='zipcode']").fill("60415");
  await page.locator("//input[@id='mobile_number']").fill("+1234567890");
  await page.locator("//button[@data-qa='create-account']").click();

  // Verify account creation
  await expect(page.locator("//b[.='Account Created!']")).toBeVisible();

  await page.locator("//a[@data-qa='continue-button']").click();
  // Verify that user is logged in
  


















});