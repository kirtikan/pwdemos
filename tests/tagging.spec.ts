/*
1.  To run all sanity tests:
    npx playwright test tagging.spec.ts --grep "@sanity"

2.  To run all regression tests:
    npx playwright test tagging.spec.ts --grep "@regression"

3.  To run test which belong to both sanity & regression
    npx playwright test tagging.spec.ts --grep "(?=.*@sanity)(?=.*@regression)"

4. To run tests which belongs to either sanity or regression
    npx playwright test tagging.spec.ts --grep "@sanity|@regression"

5. run sanity test which is not belong to regression
    npx playwright test tagging.spec.ts --grep "@sanity" --grep-invert "@regression"
*/

import {test,expect} from "@playwright/test";

/*
test("@smoke @regression check title of home page", async ({page})=>{
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
}) */

test('check title of home page',{tag:'@sanity'}, async ({page})=>{
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
});

test('check navigation to Store page',{tag:'@regression'}, async ({page})=>{
    await page.goto("https://www.google.com/");
    await page.locator("text='Store'").click();

    await expect(page).toHaveTitle("Google Store for Google Made Devices & Accessories");
});

test('check Top recommendations',{tag:['@sanity','@regression']}, async ({page})=>{
    await page.goto("https://www.google.com/");
    await page.locator("text='Store'").click();
    await expect(page.locator('text="Ask more of your phone."')).toHaveText("Ask more of your phone.");
});