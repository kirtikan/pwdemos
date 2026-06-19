import {test,expect,chromium} from "@playwright/test";

test("browser settings", async ({})=> {
    const browser = await chromium.launch({headless: false});

    const context = await browser.newContext(
        {
            viewport: {width: 1200, height: 800},
            locale: 'en-US',
            //proxy: {server: 'http://myproxy.com:3235'} //to give proxy details
            ignoreHTTPSErrors: true //to ignore SSL certificate
    
        }  //for global setting we can set in palywright.config
    );
    const page = await context.newPage();
   
    //await page.goto("https://www.google.com/");
    await page.goto(" https://expired.badssl.com/");
    await page.waitForTimeout(2000);

})