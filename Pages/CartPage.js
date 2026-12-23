export class CartPage{
    constructor(page){
        this.page=page
        this.cartItemName=page.locator(".cart_item .inventory_item_name");
    }


}