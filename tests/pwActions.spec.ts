import {test,expect,Locator} from "@playwright/test";

test("Text Input actions",async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    const textBox:Locator = page.locator('#name');

    //for textboxes
    await expect(textBox).toBeVisible();
    await expect(textBox).toBeEnabled();
    const textBoxLen : string | null = await textBox.getAttribute("maxlength");
    expect(textBoxLen).toBe('15');

    await textBox.fill("John Canedy");
    //console.log("content of First Name",await textBox.textContent()); //empty value
    console.log("content of First Name",await textBox.inputValue());
    const enteredValue:string = await textBox.inputValue();
    expect(enteredValue).toBe("John Canedy");
 
    await page.waitForTimeout(1000); 
});

//for radio buttons
test("radio actions",async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    const radioBtnMale:Locator = page.locator('#male');

    await expect(radioBtnMale).toBeVisible();
    await expect(radioBtnMale).toBeEnabled();
    expect(await radioBtnMale.isChecked()).toBe(false);

    await radioBtnMale.check(); //to check
    expect(await radioBtnMale.isChecked()).toBe(true);
    await expect(radioBtnMale).toBeChecked(); //always prefer

    await page.waitForTimeout(1000);
});

//for checkboxes
test.only("checkboxes actions",async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    //select specific checkbox
    const sundayCheckbox:Locator = page.getByLabel("Sunday");
    await sundayCheckbox.check();
    await expect(sundayCheckbox).toBeChecked();

    //select all checkboxes and assert if each is checked or not 
    const days:string[] = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const checkboxes:Locator[] = days.map(index => page.getByLabel(index));
    expect(checkboxes.length).toBe(7);

/*     for(const checkbox of checkboxes){
        await checkbox.check();
        await expect(checkbox).toBeChecked();
    }
    await page.waitForTimeout(3000);

    //uncheck last 3 checkboxes and assert
     for(const checkbox of checkboxes.slice(-3)){
        await checkbox.uncheck();
        await expect(checkbox).not.toBeChecked();
    } 
    await page.waitForTimeout(3000);

    //Toggle chheckboxes: if checked: then uncheck, if uncheck: then check; assert state flipped
    for(const checkbox of checkboxes){
        if(await checkbox.isChecked()){
            await checkbox.uncheck();
            await expect(checkbox).not.toBeChecked();
        }
        else{
            await checkbox.check();
        await expect(checkbox).toBeChecked();
        }        
    }
    await page.waitForTimeout(5000); */

    //randomly select checkboxes- select by index (1,3,6) & assert
/*     const indArr:number[] = [1,3,6];
    for(const i of indArr){
        await checkboxes[i].check();
        await expect(checkboxes[i]).toBeChecked();
    }
    await page.waitForTimeout(5000);
 */
    //select checkboxes based on a value
    const weekname:string = "Friday";
    
    for(const label of days){
        if(label.toLowerCase()===weekname.toLowerCase()){
            const LabeledCheckbox:Locator = page.getByLabel(label);
            await LabeledCheckbox.check();
            await expect(LabeledCheckbox).toBeChecked();
        }
    }
    await page.waitForTimeout(5000);
});
