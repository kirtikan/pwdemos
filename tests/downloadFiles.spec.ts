import {test,expect} from "@playwright/test";
import fs from 'fs';

test("download text file", async ({page})=> {
    await page.goto("https://testautomationpractice.blogspot.com/p/download-files_25.html");

    await page.locator("#inputText").fill("Welcome You!!"); //fill text in inputbox
    await page.locator("#generateTxt").click(); //click on Generate download link

    //start waiting for the download before clicking
    const [download] = await Promise.all([     //[download] [] takes first return type only
    page.waitForEvent('download'),
    page.locator('#txtDownloadLink').click()
    ]);

    //save the file to custome path
    const downloadPath = 'downloads/testfile.txt';

    //to verify that file is downloaded will use file concept from JS/TS: import fs
    let ifFileExist = fs.existsSync(downloadPath);     
    if(ifFileExist){
        fs.unlinkSync(downloadPath); // to delete already existed files
    }
    
    await download.saveAs(downloadPath); //saving the file at specific location

    ifFileExist = fs.existsSync(downloadPath);
    expect(ifFileExist).toBeTruthy();

    await page.waitForTimeout(5000);
})

test.only("download pdf file", async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/p/download-files_25.html");

    await page.locator("#inputText").fill("Welcome You!!"); //fill text in inputbox
    await page.locator("#generatePdf").click(); //click on Generate download link

    //start waiting for the download before clicking
    const [download] = await Promise.all([     //[download] [] takes first return type only
    page.waitForEvent('download'),
    page.locator('#pdfDownloadLink').click()
    ]);

    //save the file to custome path
    const downloadPath = 'downloads/testfile.pdf';

    //to verify that file is downloaded will use file concept from JS/TS: import fs
    let ifFileExist = fs.existsSync(downloadPath);     
    if(ifFileExist){
        fs.unlinkSync(downloadPath); // to delete already existed files
    }
    
    await download.saveAs(downloadPath); //saving the file at specific location

    ifFileExist = fs.existsSync(downloadPath);
    expect(ifFileExist).toBeTruthy();

    await page.waitForTimeout(5000);
})