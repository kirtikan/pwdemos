/* Keyboard methods:
    insertText
    down
    up
    press
    type
await page.keyboard
*/

import {test,expect} from "@playwright/test";

test("keyboard actions - simple way", async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    //series of actions
    // focus on element -> provide text input -> Ctrl+A -> Ctrl+C -> Press Tab(2 times) -> Ctrl+V -> 
    // Press Tab(2 times) -> Ctrl+V
    
    const input1 = page.locator("#input1");
    await input1.focus(); //alternate click()

    await page.keyboard.insertText("Welcome");

    await page.keyboard.down('Control');
    await page.keyboard.press('A');
    await page.keyboard.up('Control');

    await page.keyboard.down('Control');
    await page.keyboard.press('C');
    await page.keyboard.up('Control');

    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');

    await page.keyboard.down('Control');
    await page.keyboard.press('V');
    await page.keyboard.up('Control');

    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');

    await page.keyboard.down('Control');
    await page.keyboard.press('V');
    await page.keyboard.up('Control');

    await page.waitForTimeout(5000);

})

test.only("keyboard actions modified way", async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    const input1 = page.locator("#input1");
    await input1.focus(); //alternate click()

    await page.keyboard.insertText("Welcome");

    await page.keyboard.press('Control+A');

    await page.keyboard.press('Control+C');

    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');

    await page.keyboard.press('Control+V');

    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');

    await page.keyboard.press('Control+V'); 

    await page.waitForTimeout(5000);

})