import {test,expect,Locator, Page} from "@playwright/test";

async function selectDate(targerYear:string,targetMonth:string,targetDate:string,page:Page,isFuture:boolean){
while(true){
        const currentMonth = await page.locator(".ui-datepicker-month").innerText();
        const currentYear = await page.locator(".ui-datepicker-year").innerText();

        if(currentMonth===targetMonth && currentYear===targerYear){
            break;
        }

        if(isFuture===true){
            await page.locator(".ui-datepicker-next").click(); //Future Date
        }
        else{
            await page.locator(".ui-datepicker-prev").click(); //Past date
        }
    }


    // const allDates:Locator[] = await page.locator(".ui-datepicker-calendar td").all();
    // for(let dt of allDates){
    //     let dateText = await dt.innerText();

    //     if(dateText === targetDate){
    //         await dt.click();
    //         break;
    //     }
    // }

    await page.locator(".ui-datepicker-calendar td").filter({hasText: targetDate}).click();
    
}

test("JQuery DatePicker", async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    const dateInput:Locator = page.locator("#datepicker");
    await expect(dateInput).toBeVisible();

    //Approach 1: using fill method
    //await dateInput.fill("03/31/2026"); //mm/dd/yyyy
    
    //Approach 2: using date picker
    await dateInput.click(); //open the date

    //select target date
    const year = '2023';
    const month = 'June';
    const date = '15';

    await selectDate(year,month,date,page,false)
    const expectedDate='06/15/2023';
    await expect(dateInput).toHaveValue(expectedDate);

    await page.waitForTimeout(5000);
})