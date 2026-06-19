import {Page,Locator} from "@playwright/test";

export class CartPage{
    private readonly page: Page;
    private readonly cartCells : Promise<Array<Locator>>;

    constructor(page: Page){
        this.page = page;
        this.cartCells = this.page.locator("#tbodyid td").all();
    }

    //methods to check if a specific product is in cart
    async isProductInCart(pruductName: string)
    {
        const cells = await this.cartCells;
        for(const cell of cells ){
            const text = (await cell.innerText()).trim();
            if(text===pruductName){
                return true;
            }
        }
        return false;
    }

}