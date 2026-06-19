import {test,expect, Locator} from "@playwright/test";

test("verify xpath axes",async ({page})=>{
    await page.goto("https://www.w3schools.com/html/html_tables.asp");

    const germanyLoc:Locator = page.locator("//td[text()='Germany']");
    await expect(germanyLoc).toHaveText("Germany");

    //parent
    const paretLoc:Locator = page.locator("//td[text()='Germany']/parent::tr");
    await expect(paretLoc).toContainText("Alfreds Futterkiste Maria Anders");

    //child
    const secondRoeCells:Locator = page.locator("//table[@id='customers']//tr[2]//child::td");
    await expect(secondRoeCells).toHaveCount(3);

    //ancestor
    const ancestorLoc:Locator = page.locator("//td[text()='Germany']/ancestor::table");
    await expect(ancestorLoc).toHaveAttribute("id","customers");

    //decendent - like all in table
    const decendentLoc:Locator = page.locator("//table[@id='customers']//child::td");
    await expect(decendentLoc).toHaveCount(18);

    //following
    //following-sibling

    //preceding  -->"//td[text()='Germany']//preceding-sibling::td"
    //preceding-sibling --> ""
})