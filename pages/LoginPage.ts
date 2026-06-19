import { Page, Locator } from "@playwright/test";

export class LoginPage {
    //define the variables : private & readonly
    private readonly page: Page;
    private readonly loginLink: Locator;
    private readonly userNameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;

    //constructor
    constructor(page: Page) {
        this.page = page;
        this.loginLink = this.page.locator("#login2");
        this.userNameInput = this.page.locator("#loginusername");
        this.passwordInput = this.page.locator("#loginpassword");
        this.loginButton = this.page.locator("button[onclick='logIn()']");
    }

    //actions
    async clickLoginLink(): Promise<void> {
        await this.loginLink.click();
    }

    async enterUserName(userName: string): Promise<void> {
        await this.userNameInput.clear();
        await this.userNameInput.fill(userName);
    }

    async enterPassword(password: string): Promise<void> {
        await this.passwordInput.clear();
        await this.passwordInput.fill(password);
    }

    async clickLoginButton(): Promise<void>{
        await this.loginButton.click();
    }

    async loginPerform(userName:string, password:string){
        await this.clickLoginLink();
        await this.enterUserName(userName);
        await this.enterPassword(password);
        await this.clickLoginButton();
    }

}