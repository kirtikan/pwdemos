import {test} from "@playwright/test";

test.describe("Group1", async ()=>{

    test("Test1", async ()=>{
    console.log("Test1 Ran")
    });

    test("Test2", async ()=>{
    console.log("Test2 Ran");
    });

})

test.describe("Group2", async ()=>{

    test("Test3", async ()=>{
    console.log("Test3 Ran");
    });

    test("Test4", async ()=>{
        console.log("Test4 Ran");
    });
})

