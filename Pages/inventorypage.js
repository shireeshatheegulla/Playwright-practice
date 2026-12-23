export class inventorypage{
    constructor(page){
        this.page=page;
        this.addBackPackButton=page.locator("#add-to-cart-sauce-labs-backpack");
        this.cartbadge=page.locator(".shopping_cart_badge");


    }
    async addBackpackToCart(){
        await this.addBackPackButton.click();
    
    }
}