import {test, expect} from '@playwright/test';
import { json } from 'stream/consumers';

//page fixture is not used here, as we are not dealing with page
//we are playwing in backgroud interface, so API

const baseURL = 'https://reqres.in/api'  // example endpoint for understanding

test('Print JSON body from response', async({request})=>{

    const response = await request.get(`${baseURL}/users/3`)
    expect(response.status()).toBe(200)

    const responseBody = JSON.parse(await response.text())
    console.log(responseBody)

})
