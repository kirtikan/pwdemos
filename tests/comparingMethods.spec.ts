import {test,expect,Locator} from "@playwright/test";

test("Comparing methods", async ({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");

    const products:Locator = page.locator(".product-title");

    //1. innerText() Vs textContent()
    // console.log(await products.nth(1).innerText()); //without spaces
    // console.log(await products.nth(1).textContent()); //with spaces

/*     const count = await products.count();
    for(let i=0; i<count; i++){
        console.log(await products.nth(i).innerText()); //without spaces
        const productName = await products.nth(i).textContent();
        console.log(productName?.trim()); //? added bcoz textContent() can be null:string
    }
 */
    //2. allInnerTexts() Vs allTextContents()
    console.log("allInnerTexts() Vs allTextContents()");

    // const productsText = await products.allInnerTexts();
    const productsText = await products.allTextContents();
    console.log("products names: ", productsText.map(t=>t.trim()));

    //3. all() : returns array of locators
    const productsLocators: Locator[] = await products.all();
    //console.log(productsLocators[1].innerText());
    for(let loc of productsLocators ){
        console.log(await loc.innerText());   
    }

    //for in loop: var represents index
/*     for(let i in productsLocators){
        console.log(await productsLocators[i].innerText());
    } */

})