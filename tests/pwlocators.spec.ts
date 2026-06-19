/* 
DOM : Document Object Model -> API interface provided by browser we can see as we inspect the page

page.getByAltText() -for images like img or areags
page.getByRole() --like btn,dropdown, checkbox, radio btn
page.getByText() - reg exp also we can give -specially for non interactive elements
page.getByPlaceHolder()
page.getByLabel() --maily for form controls where labels are there
page.getByTitle()
page.getByTestId()
 */
import {test,expect, Locator} from "@playwright/test";

test("Verify Playwright Locators",async ({page})=>{
    await page.goto("https://demo.nopcommerce.com/");

    const logo:Locator = page.getByAltText("nopCommerce demo store");
    //logo.click();
    await expect(logo).toBeVisible();
    //await expect(page.getByText("Welcome to our store")).toBeVisible(); //full string
    //await expect(page.getByText("Welcome to")).toBeVisible(); //provided substring
    await expect(page.getByText(/Welcome\s+To\s+Our\s+Store/i)).toBeVisible(); //provided reg exp 
    // (i for case insensitive)

    //getByRole - sometime you don't have role attribute (btn,radio,checkbox etc), for certain element role 
    // is implicit (i.e. when role and tag is same) and for some role is explicit (i.e. when role & tag is diff)
    //like tag is input & role is checkbox
    //for <h> tag role is 'heading'
/*     await page.getByRole("link",{name:'Register'}).click();
    await expect(page.getByRole("heading",{name:'Register'})).toBeVisible();
    //await expect(page.getByText("Register")).toBeVisible();

    await page.getByLabel("First name:").fill("John");
    await page.getByLabel("Last name:").fill("Kenedy");
    await page.getByLabel("Email:").fill("john@gmail.com");

    await page.getByPlaceholder("Search store").fill("Apple Macbook Pro");
 */
    //await page.goto("file:///C:/Users/Kirti%20Kanojiya/OneDrive/Documents/Playwrigh%20Learning/Basic%20Features/Day18/app.html");
    //to have a local html page to run on local server we install a extension live-server
    //then select that file vsc to go on live server , same url can give under goto
    
    await page.goto("http://127.0.0.1:5500/tests/app.html");
    
    await expect(page.getByTitle("Home page link")).toHaveText("Home");

    //getByTestId() -- this is customizable, when txt or role based locator are not suitable
    //suppose if you have different attribut for data-id than data-test-id then to customize it
    //under paywright.config.ts -> use: -> testIdAttribute: data-id

    await expect(page.getByTestId("profile-email")).toHaveText("john.doe@example.com");

});








