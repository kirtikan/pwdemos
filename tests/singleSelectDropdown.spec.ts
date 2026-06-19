import {test,expect,Locator} from "@playwright/test"

test("single select option",async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    
    //1. select option from the dropdown (4 ways)

    await page.locator("#country").selectOption("India"); //visible text
    //await page.locator("#country").selectOption({value:'usa'}); //select by value
    //await page.locator("#country").selectOption({label:'India'}); //select by label
    //await page.locator("#country").selectOption({index:3}); //by using index (we can count)

    await page.waitForTimeout(5000);

    //check count of options
    const dropdownOptions:Locator = page.locator("#country>option");
    await expect(dropdownOptions).toHaveCount(10);

    //check an option present in the dropdown
    const optionText:string[] = (await dropdownOptions.allTextContents()).map(t=>t.trim());
    console.log(optionText);
    expect(optionText).toContain('Japan');

    //printing options from the dropdown
    for(let option of optionText){
        console.log(option);
    }
    

})