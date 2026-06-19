/*
pre-requisite: install the csv-parse module to read CSV files
npm install csv-parse
*/

import { test, expect } from "@playwright/test";
import fs from "fs";
import { parse } from "csv-parse/sync";

// interface LoginData {
//     email: string;
//     pwd: string;
//     validity: string;
// } //when we have not given DT for records

//reading data from csv
const csvpath = "test-data/data.csv";
const fileContent = fs.readFileSync(csvpath, "utf-8");
const records: any = parse(fileContent, { //columns: true, --> this works 
                                                columns: (headers) => //in my csv 1 col has issue so this
    headers.map(h => h.trim().replace(/^['"]|['"]$/g, "")), 
                                                 skip_empty_lines: true });

//main test
test.describe("login data driven test", () => {
    for (let data of records) 
    {
        test(`login test for "${data.email}"and "${data.pwd}"`, async ({ page }) => {

            await page.goto("https://demowebshop.tricentis.com/login");
            //fill form
            await page.locator("#Email").fill(data.email);
            await page.locator("#Password").fill(data.pwd);
            await page.locator("input[value='Log in']").click();

            if (data.validity?.toLowerCase() === "valid") {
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


