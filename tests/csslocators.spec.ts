/* 
CSS
2 types of css locators
1) absolute
2) relative 

tag with id    tag#id    #id
tag with class  tag.class     .class
tag with any other attribute  tag[attribute=value]     [attribute=value]
tag with class and attribute  tag.class[attribute=value]     .class[attribute=value]

page.locator(css/xpath)

*/

import {test, expect, Locator} from "@playwright/test";

test("Verify CSS Locators",async ({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");

    //#id
    const searchbox:Locator = page.locator("#small-searchterms");
    await expect(searchbox).toBeVisible();
    await searchbox.fill("T-shirts");
    await page.waitForTimeout(2000);

    //.class
    await page.locator(".search-box-text").clear();
    await page.waitForTimeout(2000);
    await page.locator(".search-box-text").fill("T-shirts");
    await page.waitForTimeout(1000);

    //[attribute=value]
    await page.locator("[name=q]").clear();
    await page.waitForTimeout(1000);
    await page.locator("[name=q]").fill("T-Shirts");
    await page.waitForTimeout(1000);

    //.class[attribute=value]
    await page.locator(".search-box-text[value='Search store']").clear();
    await page.waitForTimeout(1000);
    await page.locator(".search-box-text[value='Search store']").fill("T-Shirts");

    await page.goto("https://testpages.eviltester.com/");
    

});