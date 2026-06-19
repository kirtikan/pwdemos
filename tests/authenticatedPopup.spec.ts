import {test,expect} from "@playwright/test";

test("authenticated popup", async ({browser})=>{

    //const context = await browser.newContext();
    const context = await browser.newContext({httpCredentials: {username:'admin', password:'admin'}}); //for approach 2
    const page = await context.newPage();

    //Approach 1: directly pass login in url which is preferred
    // http://userrname:password@the-internet.herokuapp.com/basic_auth
/*
   await page.goto("http://admin:admin@the-internet.herokuapp.com/basic_auth");

    await page.waitForLoadState(); // wait for page loaded completely
    await expect(page.locator('text=Congratulations')).toBeVisible();

    await page.waitForTimeout(5000);
 */
    //Approach 2: using context like ther we pass credentials
    await page.goto("https://the-internet.herokuapp.com/basic_auth");
    await page.waitForLoadState(); // wait for page loaded completely
    await expect(page.locator('text=Congratulations')).toBeVisible();

    await page.waitForTimeout(5000);


})