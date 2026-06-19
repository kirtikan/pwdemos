import {test,expect,chromium} from "@playwright/test";

test("cookies settings", async ({})=> {
    const browser = await chromium.launch({headless: false});
    const context = await browser.newContext();

    const page = await context.newPage();

    context.addCookies([{name: 'mycookie', value: '12345', url: "https://testautomationpractice.blogspot.com/"}])

    await page.goto("https://testautomationpractice.blogspot.com/");
    console.log("cookies added");

    //get the details of cookies by name
    const allCookies = await context.cookies(); //will return cookies array
   const retrivedCookie = allCookies.find((i)=>i.name==='mycookie')

   console.log("Printing cookie details: ", retrivedCookie)
    expect(retrivedCookie?.value).toBe('12345');
    expect(retrivedCookie).toBeDefined();

    //get all the cookies as some added by browser itself also
    console.log("total number of cookies: ", allCookies.length);

    expect(allCookies.length).toBeGreaterThan(0);

    //printing all the cookies:
    console.log("printing all the cookies");
    for(let coo of allCookies){
        console.log(`${coo.name} : ${coo.value}`);
    }

    //to clear all the cookies:
    await context.clearCookies();
    const coLen = await context.cookies();
    expect(coLen.length).toBe(0);

    await page.waitForTimeout(2000);

})