const { test, expect } = require("@playwright/test");

test ('Get movie titles on Top Rated page', async ({page}) => {
    await page.goto(
      "https://debs-obrien.github.io/playwright-movies-app?category=Popular&page=1");

      const topRatedButton= await page.locator("//div[contains(text(),'Top Rated')]");
      await topRatedButton.click();

      // validation that we're are on the Top Rated page

      const pageName = await page.locator("//h1").textContent('Top Rated');

      // get movies titles

      const movieTitles = await page.locator("//h2[@class='jsx-556680842 poster-title poster-title-color']").allTextContents();
        console.log("Top Rated Movie Titles:", movieTitles);

        // assertion for movies with 4+ stars rated

      
  });