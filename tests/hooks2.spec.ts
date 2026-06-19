/*
open app ----> beforeAll()
    login ----> beforeEach()
        find products
    logout ----> afterEach()
    login
        add products to cart
    logout
close app -----> afterAll
*/

import { test, expect, Page } from "@playwright/test";
let page: Page; //to make single page instance for all tests which get open once & close once.

test.beforeAll("open app", async ({ browser }) => {
    page = await browser.newPage();
    await page.goto("https://www.demoblaze.com/index.html");
})

test.afterAll("close app", async () => {
    await page.close();
})

test.beforeEach("login", async () => {
    await page.locator("#login2").click();
    await page.locator("#loginusername").fill("pavanol");
    await page.locator("#loginpassword").fill("test@123");
    await page.locator("button[onclick='logIn()']").click();
    await page.waitForTimeout(2000);
})

test.afterEach("logout", async () => {
    await page.locator("#logout2").click();
})

test.describe("mygroup", async () => {
    test("find no. of products", async () => {
        const products = page.locator("#tbodyid .hrefch");
        const proCount = await products.count();
        console.log("No. of products: ", proCount);
        await expect(products).toHaveCount(9);
    })

    test("Add product to cart", async () => {
        await page.locator("text='Samsung galaxy s6'").click();

        //handle alert before add to cart click
        page.once("dialog", async (dialog) => {
            expect(dialog.message).toContain("Product added");
            await dialog.accept();
        })
        await page.locator(".btn.btn-success.btn-lg").click();
       
    })
})

