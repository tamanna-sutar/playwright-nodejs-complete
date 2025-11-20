import {test, expect} from '@playwright/test';

// GET - to fetch

//page fixture is not used here, as we are not dealing with page
//we are playwing in backgroud interface, so API

const baseURL = 'https://reqres.in/api'  // example endpoint for understanding

test('GET request: Get the data and assert values', async({request})=>{

    const response = await request.get(`${baseURL}/users/1`)
    expect(response.status()).toBe(200)

    const responseBody = JSON.parse(await response.text())
    console.log(responseBody)

    expect(responseBody.data.id).toBe(1);
    expect(responseBody.data.email).toBeTruthy();
    expect(responseBody.data.first_name).toBe('George');
    expect(responseBody.data.last_name).toBe("Bluth");
    console.log(true)

})
