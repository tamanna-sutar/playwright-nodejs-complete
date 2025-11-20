import {test, expect} from '@playwright/test';

// PUT - to modify/update

const baseURL = 'https://reqres.in/api'  // example endpoint for understanding

test('PUT request: Update user', async({request})=>{

    const response = await request.put(`${baseURL}/users/2`,{
        data:{
            name: 'new name',
            job: 'new job'
        }
    })

    const responseBody = JSON.parse(await response.text())
    console.log(responseBody)

    expect(response.status()).toBe(200);
    expect(responseBody.name).toBe('new name');
    expect(responseBody.job).toBe('new job');
    expect(responseBody.updatedAt).toBeTruthy();
})
