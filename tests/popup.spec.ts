import {test,expect} from "@playwright/test";

test("handle popups",async ({browser})=>{
    const context = await browser.newContext();
    const page = await  context.newPage();

    await page.goto("https://testautomationpractice.blogspot.com/");

    //multiple popups
    // page.waitForEvent('popup');
    // await page.locator("#PopUp").click();

    await Promise.all([page.waitForEvent('popup'),await page.locator("#PopUp").click()]);

    const allPopupWindows = await context.pages(); //returns array of pages
    console.log("Number of pages: ", allPopupWindows.length);

    console.log(allPopupWindows[0]?.url());
    console.log(allPopupWindows[1]?.url());
    console.log(allPopupWindows[2]?.url());

    for(const pw of allPopupWindows){
        const title = await pw.title();
        if(title.includes('Playwright')){
            pw.locator(".getStarted_Sjon").click();
            //perform any other actions
            pw.close(); //will close playwrigt
        }
    }
    await page.waitForTimeout(5000);
})