import {test,expect} from "@playwright/test";

test("flaky test", async ({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await page.locator('[name="username"]').fill("Admin");
    await page.locator('[name="password"]').fill("admin123");
    await page.locator('[type=submit]').click();

    await page.waitForTimeout(10000); //added inteltionally to logout and make it flaky to check 
    // global setting for reteies

    const uname = await page.locator(".oxd-userdropdown-name");
    await expect(uname).toBeVisible();

})