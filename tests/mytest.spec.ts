import {test,expect} from "@playwright/test";

//syntax
/* test("title",()=>{
//step 1
//step 2
}) */

//fixture - global variable from pw itself : page, browser
// to launch a url we need to pass page fixtute as a parameter and to pass it we need to wrap it in {}
//for multiple assertions have different tests bcoz of await if one fail it won't execute next

//to run on specific browser:   npx playwright test --project chromium
//to run spicific file: npx playwright test fileName.spec.ts
//to run specifics test like match tests titles: npx playwright test -g "verify"
//we can club also : npx playwright test --project chromium -g "title" 
//to run in headed mode: npx playwright test --headed
//to run from ui: npx playwright test --ui
//to run in debug mode: npx playwright test file.spec.ts --debug

test("verify page title",async ({page})=>{

    await page.goto("https://playwright.dev/");
    let title:string =await page.title();
    console.log(title);
    await expect(page).toHaveTitle("Fast and reliable end-to-end testing for modern web apps | Playwright");
})