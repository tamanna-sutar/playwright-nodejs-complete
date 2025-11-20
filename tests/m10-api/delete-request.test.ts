import {test, expect} from '@playwright/test';

// Delete - to remove/delete

const baseURL = 'https://reqres.in/api'  // example endpoint for understanding

test('Delete request: Delete user', async({request})=>{

    const response = await request.delete(`${baseURL}/users/2`)
    expect(response.status()).toBe(204);
    // delete has no body
})
