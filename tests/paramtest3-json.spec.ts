import {test,expect} from "@playwright/test";
import fs from "fs";

const jsonPath = "test-data/data.json";
const loginDataSet:any = JSON.parse(fs.readFileSync(jsonPath,"utf-8"));
// import data from "../test-data/data.json"
// const newData = JSON.parse(JSON.stringify(data));

test.describe("login data driven test", async() => {
for(const {email, pwd, validity} of loginDataSet){
        test(`login test for ${email} and ${pwd}`, async ({ page }) => {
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
