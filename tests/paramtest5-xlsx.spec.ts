/*
pre-requisite: install the csv-parse module to read CSV files
npm install xlsx

for empty cell data put single quote in empty cell in excel sheet
*/

import { test, expect } from "@playwright/test";
import fs from "fs";
import * as XLSX from "xlsx";

//file --> Workbook --> sheets --> rows & columns

const excelPath = "test-data/data.xlsx";
const workbook = XLSX.readFile(excelPath);
const sheetName = workbook.SheetNames[0];
const workSheet = workbook.Sheets[sheetName];

//convert worksheet to json:
const loginData:any = XLSX.utils.sheet_to_json(workSheet);

//main test
test.describe("login data driven test", () => {
    for (let {email,pwd,validity} of loginData) 
    {
        test(`login test for "${email}"and "${pwd}"`, async ({ page }) => {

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


