import {test,expect,Locator} from "@playwright/test"

test("sorted dropdown option",async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    const sortedOPtions:Locator = page.locator('#animals>option');
    
    const optionTexts:string[] = (await sortedOPtions.allTextContents()).map(t=> t.trim());

    const originalList:string[] = [...optionTexts]; //[...] spread operator: is used bcoz of mutable nature
    //  of sort method on array. so that it could not alter the main array
    const sortedList:string[] = [...optionTexts].sort();

    console.log("original array:", originalList);
    console.log("sorted array:", sortedList);
    expect(sortedList).toEqual(originalList);

    await page.waitForTimeout(4000);    
})