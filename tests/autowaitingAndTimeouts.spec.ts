//Auto-waiting works for actions and assertions both.
//If we want to avoid accessbitlity checks that is the auto wait for visibility. enablitity etc we can 
//do force action. it is not applicable on assertions.

//timeout is applicable for assertions as well as for tests

import {test,expect} from "@playwright/test";

test("autowaiting and forcing",async ({page})=>{

    //test timeout locally set
    test.setTimeout(50000);

    //to triple the timeout for test: i.e. 90 secs
    //test.slow();

    await page.goto("https://demowebshop.tricentis.com/");

    await expect(page).toHaveURL("https://demowebshop.tricentis.com/");
    await expect(page).toHaveTitle("Demo Web Shop");

    //to set timeout for this particular expect:
    await expect(page.locator("#small-searchterms")).toBeEnabled({timeout: 20000});

    //for force actions:
    await page.locator("#small-searchterms").fill("laptop",{force: true});
    await page.locator(".button-1.search-box-button").click({force: true});




})