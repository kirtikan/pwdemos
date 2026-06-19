import {test,expect} from "@playwright/test";

test("get booking details by Id- path param", async ({request})=>{
    const bookingId = 3; //we can give this as path param

    //sending get request along with path param
    const response = await request.get(`/booking/${bookingId}`);

    //parse the response & print
    const responseBody = await response.json();
    console.log(responseBody);

    //add assertions
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

})

test("get booking details by query params", async ({request})=>{

    const firstname = "Sally";
    const lastname = "Jones";

    //sending get request along with query param
    const response = await request.get("/booking", {
        params : {
            firstname,
            lastname
        }
    });

    //parse the response & print
    const responseBody = await response.json();
    console.log(responseBody);

    //add assertions
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    //check response should not be empty
    expect(responseBody.length).toBeGreaterThan(0);

    for(const item of responseBody){
        expect(item).toHaveProperty('bookingid');
        expect(typeof item.bookingid).toBe('number');
        expect(item.bookingid).toBeGreaterThan(0);
    }

})