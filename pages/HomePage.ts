import {Page, Locator} from "@playwright/test";

export class HomePage{
    private readonly page: Page;
    private readonly productList: Promise<Array<Locator>>;
    private readonly addToCartButton: Locator;
    private readonly cartLink: Locator;

    constructor(page: Page){
        this.page = page;

        //all product links under the product cards
        this.productList = this.page.locator("#tbodyid h4 a").all();

        //Add To Cart Btn:
        this.addToCartButton = this.page.locator("a:has-text('Add To Cart')");

        //cartLink
        this.cartLink = this.page.locator("#cartur");
    }

    //Method to add a specific product to cart
    async addProductToCart(productName: string){
        const productElements = await this.productList;

        for(const product of productElements){
            const name = await product.innerText();
            if(name===productName){
                await product.click();
                break;
            }
        }

        //click on add to cart
       await this.addToCartButton.click();

        //handle alert/dialog 
        this.page.on("dialog", async (dialog)=>{
            if(dialog.message().includes('added')){
                await dialog.accept();
            }
        })
    }

    //Method to navigate to cart
    async goToCart(){
        await this.cartLink.click();
    }
}
