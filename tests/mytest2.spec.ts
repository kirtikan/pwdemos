import {test,expect} from "@playwright/test";

test("verify page url",async ({page})=>{

    await page.goto("https://playwright.dev/");
    let url:string =await page.url();
    console.log(url);
    await expect(page).toHaveURL("https://playwright.dev/");
})