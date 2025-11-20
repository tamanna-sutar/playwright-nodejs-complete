import {test, expect} from '@playwright/test';

//page fixture is not used here, as we are not dealing with page
//we are playwing in backgroud interface, so API

const baseURL = 'https://reqres.in/api'  // example endpoint for understanding

test('Simple test to assert status of endpoint', async({request})=>{

    const response = await request.get(`${baseURL}/users/2`)
    expect(response.status()).toBe(200)
    //200: OK - http success code

})

test('Simple test to assert invalid status of endpoint', async({request})=>{

    const response = await request.get(`${baseURL}/users/non-existing-endpoint`)
    expect(response.status()).toBe(404)
    //404: Not found - http client code error

})