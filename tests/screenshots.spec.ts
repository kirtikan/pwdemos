import {test,expect} from "@playwright/test";

test("screnshots", async ({page})=> {
    await page.goto("https://demowebshop.tricentis.com/");

    const timestamp = Date.now();

    //page screnshot
    await page.screenshot({path: 'screenshots/homepage'+timestamp+'.png'});

    //full page screenshot
    await page.screenshot({path: 'screenshots/fullpage'+timestamp+'.png', fullPage: true});

    //element screenshot:
    await page.locator("[alt='Tricentis Demo Web Shop']").screenshot({path: 'screenshots/logo'+timestamp+'.png'});

    //to get screenshot & video on failure which we have done at connfig level
    await page.getByText('Welcome to our store1').screenshot({path: 'screenshots/welcome'+timestamp+'.png'})
})