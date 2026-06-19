import {test,expect} from "@playwright/test";

test("infinite scrolling", async ({page})=>{
    
    test.slow(); //set timeout for a single test Easy way to triple the default timeout i.e. 30 sec(30000 ms)
    await page.goto("https://www.booksbykilo.in/new-books?pricerange=201to500");

    //window.scrollTo(0,document.body.scrollHeight)
    //to execute JS code in PW use page.evaluate(()=>{
        ///ja code
   // })

    let previousHeight = 0;
    let totalBooksCount = 0;

    while(true)
    {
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
        
        totalBooksCount = await page.locator("#productsDiv h3").count();

        if(previousHeight===currentHeight){
            break;
        }

        previousHeight=currentHeight;
    }

    console.log("reached end of the page");
    console.log("Total books count: ", totalBooksCount);
})
