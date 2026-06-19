import {test,expect, Locator} from "@playwright/test";

test("Read data from all the test pages", async ({page})=>{
    await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html");

    let hasMorePages=true;  
    while(hasMorePages){
       const rows:Locator[] = await page.locator("#example tbody tr").all();
       for(let row of rows){
            console.log(await row.innerText());
       }
       await page.waitForTimeout(3000);
       //button[aria-label=Next]  ===css
       //button[aria-controls='example']:nth-child(9) ===css

       const nextBtnLocator:Locator = page.locator("button[aria-label=Next]");
       /* const isDisbled = await nextBtnLocator.getAttribute('class');
       if(isDisbled?.includes('disabled')){
            hasMorePages=false;
       }else{
            await nextBtnLocator.click();
       }
 */
        let isenabled = await nextBtnLocator.isEnabled();
        if(isenabled){
            await nextBtnLocator.click();
        }else{
            hasMorePages=false;
        }
       
    }  
})

test("filter the rows and check the rows count", async ({page})=>{
    await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html");

   const dropdown:Locator = await page.locator("#dt-length-0");
   await dropdown.selectOption('25');
   await page.waitForTimeout(3000);
   //await dropdown.selectOption({label:'25'});

   const rows:Locator[] = await page.locator("#example tbody tr").all();
   expect(rows.length).toBe(25); //approach 1

   const rows2= await page.locator("#example tbody tr");
   await expect(rows2).toHaveCount(25); //approach 2
})

test.only("sesrch for specific data in a table", async ({page})=>{
    await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html");
    
    const searchBox:Locator = page.locator("#dt-search-0");
    await searchBox.fill("Sonya Frost");
    await page.waitForTimeout(3000);

    const rows = await page.locator("#example tbody tr").all();
    
    if(rows.length>=1){
        let matchFound = false;

        for(let row of rows)
        {
            const text = await row.innerText();
            if(text.includes("Sonya Frost"))
            {
                console.log("Match found, record exists");
                matchFound=true;
                break;
            }
        }
        expect(matchFound).toBe(true);
        expect(matchFound).toBeTruthy();
    }else
    {
        console.log("Record not found with searched text");
    }   

})