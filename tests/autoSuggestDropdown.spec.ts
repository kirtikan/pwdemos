import {test,expect,Locator} from "@playwright/test";

test("autosuggest dropdown", async ({page})=>{
    await page.goto("https://www.flipkart.com/");

    //auto-suggest for bootstrap dropdown(hidden dropdowns) the moment you try to inspect it will disappear
    
    //to handle it we have 3 ways
    //1. using selector's hub debugger: turn it on after passing keywords then click on search bar and let 
    // it open. smtimes it works & smtimes not. close the browser & can check again
    //2. from sources- > pause script execution after opening the options 
    //3. inspect the element and post typing a keyword for dropdown press ctrl+shift+p in dom itself
    //type in : emulate focused page the dom opened options- choose this to fix the options to inspect, 
    // to disable it again ctrl+shift+p & choose Do Not emulate focused page
    await page.locator("span[role=button]").click();

    await page.locator("button[type=submit]+div.Afujtw>input[name=q]").fill("smart") //search
    await page.waitForTimeout(5000);

    const options:Locator = await page.locator("ul>li");
    const count = await options.count();
    console.log("No. of suggested options:", count);

    //printing all the suggested options in the console
    //console.log("5th option:", await options.nth(5).innerText());

    for(let i=0; i<count; i++){
        //console.log(i+"th option:", await options.nth(i).innerText());
        console.log(i+"th option:", await options.nth(i).textContent());
    }

    //select/click on the smartphone
    for(let i=0; i<count; i++){
        const text=await options.nth(i).innerText();
        if(text==='smartphone'){
            await options.nth(i).click();
            break;
        }
    }

    await page.waitForTimeout(3000);
})