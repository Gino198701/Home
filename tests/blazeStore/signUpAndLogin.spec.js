const { test, expect } = require("@playwright/test");

test("Signup with valid data", async ({ page }) => {
  await page.goto("https://www.demoblaze.com/");

  let title = await page.title();
  console.log("Page Title:", title);

  const signUpButton = page.locator("#signin2");
  await signUpButton.click();

  const username = "petras123";
  const password = "Test@1234";

  const usernameField = page.locator("#sign-username");
  const passwordField = page.locator("#sign-password");

  await usernameField.fill(username);
  await passwordField.fill(password);

  const signUpConfirmationButton = page.locator(
    "//button[@onclick='register()']"
  );
  await signUpConfirmationButton.click();
});

test("Signup with empty fields", async ({ page }) => {
  await page.goto("https://www.demoblaze.com/");

  const signUpButton = page.locator("#signin2");
  await signUpButton.click();

  const username = "";
  const password = "";

  const usernameField = page.locator("#sign-username");
  const passwordField = page.locator("#sign-password");

  await usernameField.fill(username);
  await passwordField.fill(password);

  const signUpConfirmationButton = page.locator(
    "//button[@onclick='register()']"
  );

  page.once("dialog", async (dialog) => {
    const alertMessage = dialog.message();
    console.log("Alert says:", alertMessage);
    await dialog.accept(); 
  });
  await signUpConfirmationButton.click();
});

test("Signup with existing username", async ({ page }) => {
  await page.goto("https://www.demoblaze.com/");

  const signUpButton = page.locator("#signin2");
  await signUpButton.click();

  const username = "petras123";
  const password = "Test@1234";

  const usernameField = page.locator("#sign-username");
  const passwordField = page.locator("#sign-password");

  await usernameField.fill(username);
  await passwordField.fill(password);

  const signUpConfirmationButton = page.locator(
    "//button[@onclick='register()']"
  );

  page.once("dialog", async (dialog) => {
    const alertMessage = dialog.message();
    console.log("Alert says:", alertMessage);

    await dialog.accept(); // or dialog.dismiss()
  });

  // Trigger the action that shows the alert
  await signUpConfirmationButton.click();
});

test("Login with valid credentials", async ({ page }) => {
  await page.goto("https://www.demoblaze.com/");


  const loginButton = page.locator("//a[@id='login2']");
  await loginButton.click();

  const username = "petras123";
  const password = "Test@1234";

  const usernameField = page.locator("//input[@id='loginusername']");
  const passwordField = page.locator("//input[@id='loginpassword']");

  await usernameField.fill(username);
  await passwordField.fill(password);

  const loginConfirmationButton = page.locator(
    "//button[@onclick='logIn()']"
  );
  await loginConfirmationButton.click();

  page.once("dialog", async (dialog) => {
    const alertMessage = dialog.message();
    console.log("Alert says:", alertMessage);
    await dialog.accept();
  });
  await loginConfirmationButton.click();

  const welcomeUser = page.locator("#nameofuser");
  await welcomeUser.waitFor();
  const welcomeText = await welcomeUser.innerText();
  

  const logoutButton = page.locator("#logout2");
 const logoutText = await logoutButton.textContent();

  console.log([welcomeText, logoutText]);


});
