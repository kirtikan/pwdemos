/* 
All locators in playwright by default work with elements in shadow dom.
execption is: locating through XPATH does not work
*/
import {test,expect} from "@playwright/test";

test("shadow dom", async ({page})=>{
    await page.goto("https://books-pwakit.appshot.com/");

    await page.locator("#input").fill("Playwright Automation");
    await page.keyboard.press("Enter");
    await page.waitForTimeout(5000);

    const booksFound = await page.locator("h2.title").all();
    console.log("Books found count: ", booksFound.length);

    expect(booksFound.length).toBe(20);

})

test.only("shadow dom2", async ({page})=>{
    await page.goto("");

    await page.locator("#input").fill("Playwright Automation");
    await page.keyboard.press("Enter");
    await page.waitForTimeout(5000);

    const booksFound = await page.locator("h2.title").all();
    console.log("Books found count: ", booksFound.length);

    expect(booksFound.length).toBe(20);

})