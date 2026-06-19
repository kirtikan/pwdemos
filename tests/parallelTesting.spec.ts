import {test} from "@playwright/test";

//test.describe.configure({mode:'serial'})
//test.describe.configure({mode:'parallel'})

test.describe("Group1", ()=>{

    test("test1",async ({page})=>{
        console.log("this is test1");
    });

    test("test2",async ({page})=>{
        console.log("this is test2");
    });

    test("test3",async ({page})=>{
        console.log("this is test3");
    });

    test("test4",async ({page})=>{
        console.log("this is test4");
    });

    test("test5",async ({page})=>{
        console.log("this is test5");
    });

    test("test6",async ({page})=>{
        console.log("this is test6");
    });
})