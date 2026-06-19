/*
only
skip
fail
fixme
slow
*/

import {test,expect} from "@playwright/test";

//only
test("test1", async ({page})=>{
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
})

//skip
test.skip("test2", async ({page})=>{
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
})

//skip based on certain condition
test("test3", async ({page,browserName})=>{

    test.skip(browserName==='chromium',"this test is skippe dif browser is chromium")
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
})

//fail
test.fail("test4", async ({page})=>{
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
})

//fixme
test.fixme("test5", async ({page})=>{
    await page.goto("https://www.google.com/");
    //No assertion
})

test("test6", async ({page})=>{

    test.slow(); //to triple the default(30 sec) timeout //NOT Recommented
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
})