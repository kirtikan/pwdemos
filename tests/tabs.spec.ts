import {test,expect,chromium} from "@playwright/test";

test("handle tabs",async ()=>{
    const browser = await chromium.launch(); //creating browser
    const context = await browser.newContext(); //creating context
    const parentPage = await context.newPage();  //creating 1 page

    await parentPage.goto("https://testautomationpractice.blogspot.com/");

    //2 statements should go parallely
    //context.waitForEvent('page'); //
    //parentPage.locator("button:has-text('New Tab')").click() //open new tab

    const [childPage] = await Promise.all([context.waitForEvent('page'), 
                            parentPage.locator("button:has-text('New Tab')").click()]);
    
    //switch between pages & get the title
    const pages = context.pages();
    console.log("No. of pages: ", pages.length);

    //Approach 1:
    console.log("Title of parent page: ",await pages[0]?.title());
    console.log("Title of the child page: ",await pages[1]?.title());

    //Approach 2: 
    console.log("Title of parent page: ",await parentPage.title());
    console.log("Title of the child page: ",await childPage.title());

})