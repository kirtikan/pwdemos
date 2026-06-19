import {test,expect,Locator} from "@playwright/test"
import { duplexPair } from "node:stream";

test("verify duplicated dropdown option",async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    const dropdownOptions:Locator = page.locator('#colors>option');
    //const dropdownOptions:Locator = page.locator('#animals>option');

   const optionText:string[] = (await dropdownOptions.allTextContents()).map(t=>t.trim());

   const myset = new Set<string>();
   const myarray:string[] = [];

   for(const text of optionText){
        if(myset.has(text))
        {
            myarray.push(text);
        }else
        {
            myset.add(text);
        }
   }

    console.log("duplicates options: ",myarray);
   expect(myarray.length).toBe(0)

    await page.waitForTimeout(4000);    
})