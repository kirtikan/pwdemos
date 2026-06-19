import {test} from "@playwright/test";

    test.beforeAll("before all", async ()=>{
        console.log("this is before all tests");
    })

    test.beforeEach("before each", async ()=>{
        console.log("this is before each test");
    })

    test.afterEach("after each", async ()=>{
        console.log("this is after each test");
    })

    test.afterAll("after all",async ()=>{
        console.log("this is after all the tests");
    })

    test("Test1", async ()=>{
    console.log("Test1 Ran")
    });

    test("Test2", async ()=>{
    console.log("Test2 Ran");
    });

    test("Test3", async ()=>{
    console.log("Test3 Ran");
    });

    test("Test4", async ()=>{
        console.log("Test4 Ran");
    });