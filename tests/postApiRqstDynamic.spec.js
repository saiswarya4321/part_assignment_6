
const { test, expect } = require("@playwright/test");
const { faker } = require("@faker-js/faker");
const { DateTime } = require("luxon");

test('Dynamic POST API Request', async ({ request }) => {

    
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();

    
    const totalPrice = faker.number.int({
        min: 100,
        max: 10000
    });

    
    const checkinDate = DateTime.now().toFormat("yyyy-MM-dd");

    const checkoutDate = DateTime.now()
        .plus({ days: 1 })
        .toFormat("yyyy-MM-dd");

   
    const bookingApiRequestBody = {
        firstname: firstName,
        lastname: lastName,
        totalprice: totalPrice,
        depositpaid: true,
        bookingdates: {
            checkin: checkinDate,
            checkout: checkoutDate
        },
        additionalneeds: "super bowls"
    };

    console.log("Request Body:", bookingApiRequestBody);

   
    const apiResponse = await request.post("/booking", {
        data: bookingApiRequestBody
    });

    
    expect(apiResponse.status()).toBe(200);
    expect(apiResponse.ok()).toBeTruthy();

    
    const apiResponseBody = await apiResponse.json();

    console.log("Response Body:", apiResponseBody);

    
    expect(apiResponseBody.booking).toHaveProperty(
        "firstname", firstName
    );

    expect(apiResponseBody.booking).toHaveProperty(
        "lastname", lastName
    );

    expect(apiResponseBody.booking).toHaveProperty(
        "totalprice", totalPrice
    );

    expect(apiResponseBody.booking).toHaveProperty(
        "depositpaid", true
    );

    expect(apiResponseBody.booking.bookingdates).toHaveProperty(
        "checkin", checkinDate
    );

    expect(apiResponseBody.booking.bookingdates).toHaveProperty(
        "checkout", checkoutDate
    );

});
