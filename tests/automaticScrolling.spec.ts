/* 
Most of the time playwright will do automatically scroll for you before doing any action.
Therfore you don't need to scroll explicitly.
*/

import {test,expect} from "@playwright/test";

test("scrolling to footer",async ({page}) =>{
    await page.goto("https://demowebshop.tricentis.com/");
    const footerText:string = await page.locator(".footer-disclaimer").innerText();
    console.log("Footer Test: ",footerText);

    await page.waitForTimeout(7000);
})

test.only("scrolling dropdown",async ({page}) =>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("input#comboBox").click();

    const option = await page.locator("#dropdown div:nth-child(100)");
    console.log("last option text: ",await option.innerText());
    await option.click();    

    await page.waitForTimeout(4000);
})
