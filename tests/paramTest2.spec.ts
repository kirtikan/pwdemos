import { test, expect } from "@playwright/test"

//testdata
const loginTestData: string[][] = [
    ["laura.taylor1234@example.com", "test123", "valid"],
    ["invaliduser@example.com", "test321", "invalid"],
    ["validuser@example.com", "testxyz", "invalid"],
    ["", "", "invalid"]
];

test.describe("login data driven test", () => {
    for (const [email, pwd, validity] of loginTestData) {
        test(`login test for ${email}, ${pwd} and ${validity} `, async ({ page }) => {
            await page.goto("https://demowebshop.tricentis.com/login");
            //fill form
            await page.locator("#Email").fill(email);
            await page.locator("#Password").fill(pwd);
            await page.locator("input[value='Log in']").click();

            if (validity?.toLowerCase() === "valid") {
                //log out link assertion
                await expect(page.locator(".ico-logout")).toBeVisible({ timeout: 5000 });
                await expect(page.locator(".ico-logout")).toContainText("Log out");
            } else {
                //error message assertion:
                await expect(page.locator(".validation-summary-errors")).toBeVisible({ timeout: 5000 });
                //login link assertion
                await expect(page.locator(".ico-login")).toBeVisible({ timeout: 5000 });
                await expect(page.locator(".ico-login")).toContainText("Log in");

                await expect(page).toHaveURL("https://demowebshop.tricentis.com/login");
            }
        })
    }
})


