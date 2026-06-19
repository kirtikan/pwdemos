import {test,expect,Locator} from "@playwright/test";

test("static tables",async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    const table:Locator = page.locator("table[name='BookTable'] tbody");
    await expect(table).toBeVisible();

    //1. count no. of rows
    const rows:Locator = table.locator("tr"); //chaining of locators
    await expect(rows).toHaveCount(7);

    const rowCount:number = await rows.count();
    console.log("Number of rows: ", rowCount);
    expect(rowCount).toBe(7);

    //count number of headers/columns
    const coulmns:Locator = rows.locator("th"); //chaining of locators;
    await expect(coulmns).toHaveCount(4);

    const coulmnsCount = await coulmns.count();
    console.log("No. of Columns: ",coulmnsCount);
    expect(coulmnsCount).toBe(4);

    //Read all data from 2nd row:
    const secondRowCells:Locator = rows.nth(2).locator("td");
    const secondRowData = await secondRowCells.allInnerTexts();
    console.log("second row data: ",secondRowData);
    await expect(secondRowCells).toHaveText([ 'Learn Java', 'Mukesh', 'Java', '500' ]); //pass array without quotes
    console.log("printing 2nd row data");
    for(let text of secondRowData){
        console.log(text);
    }

    //Read all the data from the table(excluding header)
    console.log("printing all the data from the table");
    const allRows:Locator[] = await rows.all(); //to get all rows locators

    for(let loc of allRows.slice(1)){ //index starts from 1 to last it will give
        const cols = await loc.locator("td").allInnerTexts()
        console.log(cols.join("\t"));
    }

    //print bookname where author is Mukesh
    const mukeshBooks:string[] = []; 
    for(let row of allRows.slice(1))
        {
        const cells = await row.locator("td").allInnerTexts();
        //if (cells.length >= 2) 
        //{
            const author = cells[1];
            const book = cells[0];
            if(author==="Mukesh"){
                console.log(`${book} \t ${author}`);
                //mukeshBooks.push(book);
                mukeshBooks.push(book!);
            }
        //}       
    } 
    expect(mukeshBooks).toHaveLength(2);

    //calculate total price of al books
    let totalPrice:number=0;
    for(let row of allRows.slice(1)){
        const cells = await row.locator("td").allInnerTexts();
        const price = cells[3];
        //totalPrice=totalPrice+parseInt(price);
        totalPrice=totalPrice+parseInt(price!);
    }
    console.log("total proce: ",totalPrice);
    expect(totalPrice).toBe(7100);
})