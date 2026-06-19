//alert(), confirm(), prompt() dialogs/JSalerts
//1) Bydefault, dialogs are auto-dismissed by playwright
//2 However you can register a dialog handler before the action that trigger sthe dialog to either 
// dialog.accept or dialog.dismiss it.

import {test,expect,Locator} from "@playwright/test";

test("Simple Dialog",async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    //register a dialog handler
    page.on("dialog",(dialog)=>{
        console.log("dialog type: ",dialog.type());
        expect(dialog.type()).toContain("alert");
        console.log("dialog Text:", dialog.message());
        expect(dialog.message()).toContain("I am an alert box!");
        dialog.accept();  
    });

    await page.getByText("Simple Alert").click();

    await page.waitForTimeout(5000);
})

test("Confirmation Dialog",async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    //register a dialog handler
    page.on("dialog",(dialog)=>{
        console.log("dialog type: ",dialog.type());
        expect(dialog.type()).toContain("confirm");
        console.log("dialog Text:", dialog.message());
        expect(dialog.message()).toContain("Press a button!");
        //dialog.accept();  
        dialog.dismiss();
    });

    await page.getByText("Confirmation Alert").click();
    const text:string = await page.locator("#demo").innerText();
    console.log("confirmation text:",text);
    await expect(await page.locator("#demo")).toHaveText("You pressed Cancel!");

    await page.waitForTimeout(5000);
})

test.only("Prompt Dialog",async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    //register a dialog handler
    page.on("dialog",(dialog)=>{
        console.log("dialog type: ",dialog.type());
        expect(dialog.type()).toContain("prompt");
        console.log("dialog Text:", dialog.message());
        expect(dialog.message()).toContain("Please enter your name:");
        expect(dialog.defaultValue()).toContain("Harry Potter");

        dialog.accept('John');  
        //dialog.dismiss();
    });

    await page.getByText("Prompt Alert").click();
    const text:string = await page.locator("#demo").innerText();
    console.log("prompt text:",text);
    await expect(page.locator("#demo")).toHaveText("Hello John! How are you today?");

    await page.waitForTimeout(5000);
})