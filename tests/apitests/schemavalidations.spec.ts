import { test, expect } from "@playwright/test";
import Ajv from 'ajv';

test("validate json schema", async ({ request }) => {
    const response = await request.get("https://mocktarget.apigee.net/json");
    const responseBody = await response.json();
    console.log(responseBody);

    //Define the json schema (we can read also from json file)
    const schema = {
        "type": "object",
        "properties": {
            "firstName": {
                "type": "string"
            },
            "lastName": {
                "type": "string"
            },
            "city": {
                "type": "string"
            },
            "state": {
                "type": "string"
            }
        },
        "required": [
            "firstName",
            "lastName",
            "city",
            "state"
        ]
    };

    const ajv = new Ajv();
    const validate = ajv.compile(schema); //this returns a validator function
    const isValid = validate(responseBody); //checks if the response  matches the schema 
    expect(isValid).toBeTruthy();

})

test("validate json schema2", async({ request }) => {
    const response = await request.get("https://jsonplaceholder.typicode.com/posts/1");
    const responseBody = await response.json();
    console.log(responseBody);

    //Define the json schema (we can read also from json file)
    const schema = {
        "type": "object",
        "properties": {
            "userId": {
                "type": "number"
            },
            "id": {
                "type": "number"
            },
            "title": {
                "type": "string"
            },
            "body": {
                "type": "string"
            }
        },
        "required": [
            "userId",
            "id",
            "title",
            "body"
        ]
    };

    const ajv = new Ajv();
    const validate = ajv.compile(schema); //this returns a validator function
    const isValid = validate(responseBody); //checks if the response  matches the schema 
    expect(isValid).toBeTruthy();

})