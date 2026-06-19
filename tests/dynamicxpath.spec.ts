import {test,expect,Locator} from "@playwright/test";

test("verify dynamic button",async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    //click btn 5 times
    //using xpath
    //const button:Locator = page.locator("//button[text()='START' or text()='STOP']");
    //using CSS:
    //const button:Locator = page.locator("button[name=start],[name=stop]");

    //using playwright 
    const button:Locator = page.getByRole('button',{name: /START|STOP/});

    for(let i=1;i<=5;i++){
        await button.click();
        await page.waitForTimeout(1000);
    }



});