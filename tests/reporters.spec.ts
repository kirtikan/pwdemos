import {test,expect} from "@playwright/test";

test.beforeEach("launch app", async ({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
})

test("logo test", async ({page})=>{
    await expect(page.locator("img[alt='Tricentis Demo Web Shop']")).toBeVisible();
})

test("title test", async ({page})=>{
    await expect(page).toHaveTitle("Demo Web Shop");
    expect(await page.title()).toContain("Demo Web Shop1");
})

test("search test", async ({page})=>{
        await page.locator("#small-searchterms").fill("laptop");
        await page.locator("input[value='Search']").click();
        await expect(page.locator("h2 a").nth(0)).toContainText("laptop",{ignoreCase: true});
})