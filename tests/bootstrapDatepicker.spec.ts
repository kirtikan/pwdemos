import {test,expect,Locator, Page} from "@playwright/test";

async function selectCheckInAndCheckOut(inputYear:string,inputMonth:string,inputDate:string,page:Page) {
    //Navigate through the calender to find the desired month & year
    while(true){
        //const checkInMonthYear = await page.locator("h3[aria-live='polite']").nth(0).innerText();
        const checkInMonthYear = await page.getByTestId('searchbox-datepicker-calendar').locator('h3').nth(0).innerText();
        const currentMonth = checkInMonthYear.split(" ")[0];
        const currentYear = checkInMonthYear.split(" ")[1];

        console.log("heading ",currentMonth+" "+currentYear);

        if(currentMonth===inputMonth && currentYear===inputYear){
            break;
        }
        else{
            //console.log("next btn click");
            await page.locator('button[aria-label="Next month"]').click();
        }
    }

    //select the specific check in date
    /*
    const allCheckInDates:Locator[] = await page.locator("table.b8fcb0c66a tbody").nth(0).locator("td").all();
    let checkInDateSelected = false;

    for(let dt of allCheckInDates){
        const dateText = await dt.innerText();
        if(dateText===inputDate){
            await dt.click();
            checkInDateSelected=true;
            break;
        }
    }
    expect(checkInDateSelected).toBeTruthy();
    */
    await page.locator("table.b8fcb0c66a tbody").nth(0).locator("td",{hasText: inputDate}).click();
}

test("booking.com datepicker test- check-in & check-out", async ({page})=>{
    await page.goto("https://www.booking.com/");

    await page.locator("button[aria-label='Dismiss sign-in info.']").click(); 
    await page.getByTestId("searchbox-dates-container").click(); //click on the date picker field to open calender

    //====== check in date selection ==========
    let checkInYear = '2027';
    let checkInMonth = 'January';
    let checkInDate = '20';

    await selectCheckInAndCheckOut(checkInYear,checkInMonth,checkInDate,page);
    
    //====== check out date selection ==========
    let checkOutYear = '2027';
    let checkOutMonth = 'February';
    let checkOutDate = '25';

    await selectCheckInAndCheckOut(checkOutYear,checkOutMonth,checkOutDate,page);

    //await page.pause();
    await page.waitForTimeout(5000);
})
