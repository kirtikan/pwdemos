import {test,expect} from "@playwright/test";

test("mouse hover", async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    const pointMe = page.locator("button.dropbtn");
    await pointMe.hover();

    const laptop = page.locator(".dropdown-content:nth-child(2)");
    await laptop.hover();

    await page.waitForTimeout(4000);
})

test("right click", async ({page})=>{
    await page.goto("https://swisnl.github.io/jQuery-contextMenu/demo.html");

    const btn = page.locator("span.context-menu-one");
    await btn.click({button:'right'}); // this will click the right btn
    await page.waitForTimeout(4000);
})

test("double click", async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    const copyText = page.locator("button[ondblclick='myFunction1()']");
    await copyText.dblclick(); //it will double click

    const field1 = page.locator("#field1");
    const field2 = page.locator('#field2');
    const val = await field1.getAttribute('value')
    console.log(val);

    if(val){
        await expect(field2).toHaveValue(val);
    }
    else{
        console.log('Field1 is empty');
    }
    await page.waitForTimeout(4000);
})

test.only("drag & drop", async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    const sourceBtn = await page.locator("div#draggable");
    const destinationBtn = await page.locator("div#droppable");


    //Approach 1:
    // await sourceBtn.hover();
    // await page.mouse.down();
    // await destinationBtn.hover();
    // await page.mouse.up();

    //Approach 2: using dragTo()
    await sourceBtn.dragTo(destinationBtn);

    await page.waitForTimeout(4000);
})