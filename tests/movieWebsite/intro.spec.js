const { test, expect } = require("@playwright/test");

test("Get all genre names", async ({ page }) => {
  await page.goto(
    "https://debs-obrien.github.io/playwright-movies-app?category=Popular&page=1"
  );

  const genresSection = page
    .getByRole("heading", { name: "Genres" })
    .locator("..");

  const genreLinks = genresSection.getByRole("link");

  // wait until at least 1 link exists (and is visible)
  await expect(genreLinks.first()).toBeVisible();

  // now extract names into an array
  const genreNames = await genreLinks.allTextContents();
  console.log("Genre Names:", genreNames);

 await expect(genreNames.length).toBeGreaterThan(0);

 
});

test ('Get Discover section titles', async ({page}) => {
  await page.goto(
    "https://debs-obrien.github.io/playwright-movies-app?category=Popular&page=1");

    const discoverSection = page
    .getByRole("heading", { name: "Discover" })
    .locator("..");

    const discoverTitles = discoverSection.getByRole('link');
    await expect(discoverTitles.first()).toBeVisible();

    const titles = await discoverTitles.allTextContents();
    console.log("Discover Titles:", titles);

});

test ('Check functionality of change theme button', async ({page}) => {
  await page.goto(
    "https://debs-obrien.github.io/playwright-movies-app?category=Popular&page=1");

    const themeButton = await page.locator("//label[@for='toggle-track-desktop']");

    await themeButton.click();

  });

  test ('Search field functionality', async ({page}) => {
    await page.goto(
      "https://debs-obrien.github.io/playwright-movies-app?category=Popular&page=1");

    //   const search = page.getByRole('search');

    //   await search.getByRole('textbox').fill('Avengers');
    //     await search.getByRole('button').click();


      


    });

  
