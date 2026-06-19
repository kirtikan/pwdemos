import {test,expect,Locator} from "@playwright/test";

test("verify chrome CPU load in dynamic table", async ({page})=>{
    await page.goto("https://practice.expandtesting.com/dynamic-table");

    const table:Locator = page.locator("table.table tbody");
    await expect(table).toBeVisible();

    //no. of rows
    const rows:Locator[] = await table.locator("tr").all();
    console.log("No. of rows: ",rows.length)
    expect(rows).toHaveLength(4);

    //step 1: for chrome process get value of CPU load
    //read each row to check presence of chrome
    let cpuLoad = '';

    for(let row of rows){
       const processName = await row.locator("td").nth(0).innerText();
       if(processName==="Chrome"){
            //cpuLoad=await row.locator("td:has-text('%')").innerText();// this is CSS method
            cpuLoad = await row.locator("td",{hasText:'%'}).innerText(); //this is playwright syntax PREFERRED
           // await row.locator("td").filter("hasText:")
            console.log("CPU Load: ",cpuLoad);
            break;
       }
    }

    //Approach 2:
    //const cpuText = await table.locator("tr").filter({hasText:"Chrome"}).locator("td").filter({hasText:'%'}).innerText(); 
    const cpuText = await table.locator("tr").filter({hasText:"Chrome"}).locator("td",{hasText:'%'}).innerText();
    console.log("CpuText: ",cpuText);

    //step2: compare the values
    const yellowBoxText = await page.locator("p#chrome-cpu").innerText();
    console.log("Yellow Box Text: ",yellowBoxText);
    expect(yellowBoxText).toContain(cpuLoad);

    

    await page.waitForTimeout(5000);


})