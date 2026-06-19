import {test,expect,Locator} from "@playwright/test"

test("multi select option",async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    
    //1. select option from the dropdown (4 ways)
    //await page.locator('#colors').selectOption(['Red','Blue','Green']); //using visible text
    //await page.locator('#colors').selectOption(['red','green','yellow']); //using value
    //await page.locator('#colors').selectOption([{label:'Red'}, {label:'White'}, {label:'Green'}]); //using label
    await page.locator('#colors').selectOption([{index:0}, {index: 1}]);

    await page.waitForTimeout(4000);
    //check count of options
    const dropdownOptions:Locator = page.locator('#colors>option');
    await expect(dropdownOptions).toHaveCount(7);

    //check an option present in the dropdown
    const optionsTexts:string[] = (await dropdownOptions.allTextContents()).map(t=>t.trim());
    expect(optionsTexts).toContain('White');

    //printing options from the dropdown
    for(let option of optionsTexts){
        console.log(option);
    }
    
})