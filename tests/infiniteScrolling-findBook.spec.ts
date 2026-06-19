import {test,expect} from "@playwright/test";

test("scrolling till element found", async ({page})=>{
    
    test.slow(); //set timeout for a single test Easy way to triple the default timeout i.e. 30 sec(30000 ms)
    await page.goto("https://www.booksbykilo.in/new-books?pricerange=201to500");

    let previousHeight = 0;
    let bookFound = false;

    while(true)
    {
        const titles = await page.locator("#productsDiv h3").allInnerTexts();

        if(titles.includes("Dolphin Boy")){
            bookFound=true;
            expect(bookFound).toBeTruthy();
            console.log("Book Found!!")
            break;
        }

        //scroll down the page
        await page.evaluate(()=>{
            window.scrollTo(0,document.body.scrollHeight);
        });

        //wait for the new content to load
        await page.waitForTimeout(5000);

        //capture the current height of the page
        const currentHeight = await page.evaluate(()=>{
            return document.body.scrollHeight;
        });
        console.log("previous height: ", previousHeight);
        console.log("current height: ", currentHeight);

        if(previousHeight===currentHeight){
            break;
        }

        previousHeight=currentHeight;
    }

    console.log("reached end of the page");

    if(!bookFound){
        console.log("Book not found!!");
    }
})
