import {test,expect} from "@playwright/test";

import {LoginPage} from "../pages/LoginPage";
import {HomePage} from "../pages/HomePage";
import { CartPage } from "../pages/CartPage";

test("user can login, add a product to cart", async ({page})=>{
    await page.goto("https://www.demoblaze.com/index.html");  

    //login
    const loginPage = new LoginPage(page); 
    await loginPage.loginPerform("pavanol","test@123");

    //homepage
    const homePage = new HomePage(page);
    await homePage.addProductToCart("Samsung galaxy s6");
    await homePage.goToCart();
    await page.waitForTimeout(2000);

    //cart page
    const cartPage = new CartPage(page);
    const isProductAvl = await cartPage.isProductInCart("Samsung galaxy s6");
    expect(isProductAvl).toBe(true);

})