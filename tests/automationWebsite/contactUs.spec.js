const { test, expect } = require("@playwright/test");

test("contact us form submission", async ({ page }) => {

     await page.goto("https://automationexercise.com");

     await expect(page.locator("//a[contains(text(),' Home')]")).toBeVisible();

     const contactUsLink = page.locator("//a[contains(text(),' Contact us')]");
     await expect(contactUsLink).toBeVisible();
    await contactUsLink.click();

    await expect(page).toHaveURL("https://automationexercise.com/contact_us");

    await expect(page.locator("//h2[contains(text(),'Get In Touch')]")).toBeVisible();

    await page.locator("//input[@placeholder='Name']").fill("Jimi Hendrix");
    await page.locator("//input[@placeholder='Email']").fill("jimi.hendrix@example.com");
    await page.locator("//input[@placeholder='Subject']").fill("Test Subject");
    await page.locator("//textarea[@name='message']").fill("This is a test message for the contact us form.");

    // Upload a file

    const filePath = "test-finished-1.png";
    const fileLocator = page.locator("//input[@name='upload_file']");
    await fileLocator.setInputFiles(filePath);

await page.on("dialog", async (dialog) => {
     console.log("Dialog:", dialog.message());
     await dialog.accept(); // press OK
   });

    await page.locator("//input[@name='submit']").click();


    await expect(page.locator("//div[@class='status alert alert-success']")).toBeVisible();

    await page.locator("//a[contains(text(),' Home')]").click();

    await expect(page).toHaveURL("https://automationexercise.com/");


   




});