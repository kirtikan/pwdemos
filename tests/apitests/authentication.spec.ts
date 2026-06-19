/*
1. No Auth
2. Basic Auth/Preemptive Auth (username or Passowrd)
3. Bearer Token
4. API key authentication
*/

import { test, expect } from "@playwright/test";
import { request } from "node:http";

//1. No Auth
test("public api - No Auth", async ({ request }) => {
    const response = await request.get("https://jsonplaceholder.typicode.com/posts/1");
    expect(response.ok()).toBeTruthy();
    const responseBody = await response.json();
    console.log(responseBody);
})

//2. Basic Authentication
test("basic authentication", async ({ request }) => {
    const response = await request.get("https://httpbin.org/basic-auth/user/pass", {
                            headers: {
                                Authorization: "Basic " + Buffer.from("user:pass").toString("base64")
                            }
                        });
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
})

//3. Token authentication (Bearer)
test("Bearer Authentication", async({request})=>{
    const bearerToken = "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";

    const response = await request.get("https://api.github.com/user/repos",{
                        headers: {
                            Authorization: `Bearer ${bearerToken}`
                        }
                    });

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    console.log(await response.json());
})

test("Bearer Authentication2", async({request})=>{
    const bearerToken = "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";

    const response = await request.get("https://api.github.com/user",{
                        headers: {
                            Authorization: `Bearer ${bearerToken}`
                        }
                    });

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    console.log(await response.json());
})

//4. API Keys
test.only("API Key Authentication",async ({request})=>{
    //to generate the API key goto openweathermap.org/current

    const response = await request.get("https://api.openweathermap.org/data/2.5/weather",{
                        params:{
                            q:'Delhi',
                        appid:'3f0f9900fe8bb4a281a8a440f086bb82'
                        } 
    });

})