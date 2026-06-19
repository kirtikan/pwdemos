/*
Test: create booking
Request Type: post
Request Body: Json file

Pre-requistes:
Import fs from "fs"
*/

import { test, expect } from "@playwright/test";
import fs from "fs";

test("create post request using json file", async ({ request }) => {

    //read json file
    const jsonPath = "test-data/post_request_body.json";
    
    //request body
    const requestBody = JSON.parse(fs.readFileSync(jsonPath,'utf-8'));

    //send post request
    const response = await request.post('/booking', { data: requestBody }); //base url is in pw.config.ts

    //response extraction
    const responseBody = await response.json();
    console.log(responseBody);

    //validate status
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    //validate response body
    expect(responseBody).toHaveProperty('bookingid');
    expect(responseBody).toHaveProperty('booking');
    expect(responseBody).toHaveProperty('booking.additionalneeds');

    const booking = responseBody.booking;
    expect(booking).toMatchObject({
        firstname: requestBody.firstname,
        lastname: requestBody.lastname,
        totalprice: requestBody.totalprice,
        depositpaid: requestBody.depositpaid,
        additionalneeds: requestBody.additionalneeds
    });

    //valaidate booking dates (nested json object)
    expect(booking.bookingdates).toMatchObject({
        checkin: requestBody.bookingdates.checkin,
        checkout: requestBody.bookingdates.checkout
    });
})