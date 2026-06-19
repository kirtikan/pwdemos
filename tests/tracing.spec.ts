import {test,expect} from "@playwright/test";

test("tracing viewer",async ({page}) =>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await page.locator('[name="username"]').fill("Admin");
    await page.locator('[name="password"]').fill("admin123");

    await page.locator('[type=submit]').click();

    const uname = await page.locator(".oxd-userdropdown-name");
    await expect(uname).toBeVisible();

})

test.only("tracing viewer in locally",async ({page,context}) => {

    context.tracing.start({screenshots: true, snapshots: true});

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await page.locator('[name="username"]').fill("Admin");
    await page.locator('[name="password"]').fill("admin123");

    await page.locator('[type=submit]').click();

    const uname = await page.locator(".oxd-userdropdown-name");
    await expect(uname).toBeVisible();

    context.tracing.stop({path: 'trace.zip'});

})