//An IFrame(short for inline frame) is a HTMLl element that allows you to embedanother HTML document withing the current document
//IFrames are commonly used to embed external content such as videos, maps, or other webpages

import {test,expect,Locator} from "@playwright/test";

test("frames demo", async ({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/");

    //total no.of frames present on the page
    const frames = page.frames();
    console.log("frames count: ",frames.length);

    //to do something on frame
/*     const frame = await page.frame({url: "https://ui.vision/demo/webtest/frames/frame_1.html"});
    
    //Approach 1: using page.frame()

    if(frame){ //ifcondition bcoz frame can be null it will compile issue
        await frame.locator("[name='mytext1']").fill("hello");
        //await frame.fill("[name='mytext1']","helllo");
    }
    else{
        console.log("frame is not avl")
    } */

    //Approach 2: using frameLocator()
    const inputBox = page.frameLocator("[src='frame_1.html']").locator("[name='mytext1']");
    await inputBox.fill("John");

    await page.waitForTimeout(5000);

})

test.only("child/inner frame demo", async ({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/");

    const frame3 = page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'});
    expect(frame3).not.toBeNull();

    if(frame3){
        await frame3.locator("[name='mytext3']").fill("Welcome");
        const childFrames = frame3.childFrames(); //will return Frame[]
        console.log("child frames count", childFrames.length);
        const radio = childFrames[0]?.getByLabel("I am a human");
        await radio?.check();
        await expect(radio).toBeChecked();
    }
    else{
        console.log("frame 3 not avl");
    }

    await page.waitForTimeout(5000);
})