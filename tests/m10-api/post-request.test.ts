import {test, expect} from '@playwright/test';

// POST - to create

const baseURL = 'https://reqres.in/api'  // example endpoint for understanding

test('POST request: Create new user', async({request})=>{

    const response = await request.post(`${baseURL}/users`,{
        data:{
            id: 1000,
            name: 'Tamanna2'
        }
    })

    const responseBody = JSON.parse(await response.text())
    console.log(responseBody)

    expect(responseBody.id).toBe(1000);
    expect(responseBody.createdAt).toBeTruthy();  
})

test('POST request: Login Successfull', async({request})=>{

    const response = await request.post(`${baseURL}/login`,{
        data:{
            email: "eve.holt@reqres.in",
            password: "cityslicka"
        }
    })

    const responseBody = JSON.parse(await response.text())
    console.log(responseBody)

    expect(response.status()).toBe(200);
    expect(responseBody.token).toBeTruthy();  
})


test('POST request: Login Unsuccessfull', async({request})=>{

    const response = await request.post(`${baseURL}/login`,{
        data:{
            email: "eve.holt@reqres.in",
        }
    })

    const responseBody = JSON.parse(await response.text())
    console.log(responseBody)

    expect(response.status()).toBe(400);
    expect(responseBody.error).toBe('Missing password');
})
