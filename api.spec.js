
// import { test, expect } from '@playwright/test';

// test("Api testing", async ({ request }) => {
//    let authURL = "http://localhost:4000/api/auth/login";
//     let authResponse= await request.post(authURL, 
//         {
//             data:{
//                  "email": "{{adminEmail}}",
//                  "password": "{{adminPassword}}"
// }

//     })

//     expect(await authResponse.status()).toBe(200);
//     const jsonBody = await authResponse.json();
//     console.log(jsonBody);
//     let token = await jsonBody.data.token;
//     console.log(token);
// });
