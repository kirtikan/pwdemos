//two type of assertions are there : 
//1: auto-retrying - auto-wait for aseetrions to retry untill the assertion passes OR timeouts: where we pass
//page or locator
//2: non-retrying - do not retry, won't follow the timeout. where we pass value 

import {test,expect} from "@playwright/test";

test("playwright assertions demo", async ({page}) => {
    await page.goto("https://demowebshop.tricentis.com/");

    //auto-retry: wait for the element to be visible
    await expect(page.locator(".topic-html-content-header")).toBeVisible();

    //non-retry: do not wait to retry
    const title = await page.title();
    expect(title.includes("Demo Web Shop")).toBeTruthy();

    //negating matcher(applicable for auto/non retry assertions):
    expect(title.includes("Demo Web Shop1")).not.toBeTruthy();
    await expect(page.locator(".topic-html-content-header1")).not.toBeVisible();

})
