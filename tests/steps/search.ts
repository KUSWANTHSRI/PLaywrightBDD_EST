import { Page ,expect} from "@playwright/test";
import { createBdd } from "playwright-bdd";
const { Given, When, Then, Before } = createBdd();

import { SearchPOM } from "../../pages/SearchPOM";

let search: SearchPOM;

Before(async ({ page }) => {
    await page.goto("https://www.easemytrip.com", {
        waitUntil: "domcontentloaded"
    });

    search = new SearchPOM(page); // ✅ correct initialization
});

Given('user is on train search page', async ({ page }) => {
    await page.locator("//span[text()='Trains']").click();
});

When('user fills the  source', async () => {
    await search.FillSource("BVRM");
});

When('user fills the destination', async () => {
    await search.Filldestination("KJM");
});

When('user selects the date', async () => {
    await search.selectDate();
});

When('user clicks on search button', async () => {
    await search.performSearch();
});

Then('user should be redirected to list  available of trains', async ({ page }) => {
    const filterVisible = await page.locator("//span[text()='Filter By']").isVisible();
   await expect( await page.locator("//span[text()='Filter By']").textContent()).toBe("Filter By")
});


Then('user will get and error message', async ({page}) => {

 
});
