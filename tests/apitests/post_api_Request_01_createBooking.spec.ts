/*
Test: create booking
Request Type: post
Request Body: static json
*/
import { test, expect } from "@playwright/test";

test("create post request using static body", async ({ request }) => {
    //request body
    const requestBody = {
        "firstname": "Kirti",
        "lastname": "Kan",
        "totalprice": 111,
        "depositpaid": true,
        "bookingdates": {
            "checkin": "2026-01-01",
            "checkout": "2026-02-01"
        },
        "additionalneeds": "Breakfast"
    };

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
    expect(booking).toMatchObject(requestBody);

    //valaidate booking dates (nested json object)
    expect(booking.bookingdates).toMatchObject({
        "checkin": "2026-01-01",
        "checkout": "2026-02-01"
    });
})