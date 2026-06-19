import {test,expect} from "@playwright/test";

test("hard Vs soft assertions", async ({page}) => {
    await page.goto("https://demowebshop.tricentis.com/");
    /*
    //hard assertions
    await expect(page).toHaveTitle("Demo Web Shop");
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/");

    const logo = page.locator("img[alt='Tricentis Demo Web Shop']");
    await expect(logo).toBeVisible();

    await page.waitForTimeout(4000);
    */

    //soft assertions
    await expect.soft(page).toHaveTitle("Demo Web Shop2");
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/");

    const logo = page.locator("img[alt='Tricentis Demo Web Shop']");
    await expect(logo).toBeVisible();

    await page.waitForTimeout(4000);
})
