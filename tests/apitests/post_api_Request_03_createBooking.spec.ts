/*
Test: create booking
Request Type: post
Request Body: random/dynamic data(faker)

Pre-requistes:
Install faker-js library for generating dynamic data
npm install @faker-js/faker

Install Luxon is a birrary for working with date & times in JS.
npm install luxon
*/
import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { DateTime } from "luxon";

test("create post request using faker library", async ({ request }) => {

    //creating reuest data using faker
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const totalPrice = faker.number.int({min:100, max:5000});
    const isDeposited = faker.datatype.boolean();
    const checkin = DateTime.now().toFormat("yyyy-MM-dd");
    const checkout = DateTime.now().plus({day:5}).toFormat("yyyy-MM-dd");
    const additionalneeds = "Breakfast";

    //request body
    const requestBody = {
        firstname: firstName,
        lastname: lastName,
        totalprice: totalPrice,
        depositpaid: isDeposited,
        bookingdates: {
            checkin: checkin,
            checkout: checkout
        },
        additionalneeds: additionalneeds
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