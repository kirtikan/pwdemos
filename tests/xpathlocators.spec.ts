import {test,expect,Locator} from "@playwright/test";

test("Xpath demo in playwright",async ({page})=>{

    await page.goto("https://demowebshop.tricentis.com/");

    await expect(page.locator("//img[@alt='Tricentis Demo Web Shop']")).toBeVisible();

    //contains()
    const products:Locator = page.locator("//h2/a[contains(@href,'computer')]");
    const productsCount:number = await products.count();
    console.log("No. of computer related prods: ",productsCount);
    expect(productsCount).toBeGreaterThan(0);

    //console.log(await products.textContent()); //Error: strict mode voilation
    console.log("first computer content",await products.first().textContent());
    console.log("last computer content",await products.last().textContent());
    console.log("Nth computer content",await products.nth(1).textContent());

    let productTitles:string[] = await products.allTextContents();
    for(let pt of productTitles){
        console.log(pt);
    } 

    //starts-with
    const buildingProds = page.locator("//h2/a[starts-with(@href,'/build')]");
    console.log("starts-with build prods: ",await buildingProds.count());
    expect(await buildingProds.count()).toBeGreaterThan(0);
    //ends-with
    //text() OR normalize-space()

    //last()
    const lastItem:Locator = page.locator("//div[@class='column follow-us']//li[last()]");
    await expect(lastItem).toBeVisible();
    console.log("Text content of last item",await lastItem.textContent());
    //position()
    const postionedItem:Locator = page.locator("//div[@class='column follow-us']//li[position()=2]");
    await expect(postionedItem).toBeVisible();
    console.log("Text content of last item",await postionedItem.textContent());


});