import { expect, Page } from "@playwright/test";

export class CartPage{


    constructor(private page:Page){}


    async cartButtonClick(){
        this.page.locator('#shopping_cart_container').click()
        console.log("Cart button clicked")
    }

    async validateCartItemTitle(expectedTitle:string){
        console.log("CartItemTitle....")
        const actualTitle = await this.page.textContent('#item_4_title_link')
        expect(actualTitle).toBe(expectedTitle)
        console.log("actualTitle: "+actualTitle +"\nexpectedTitle: "+expectedTitle)
    }

    async validateCartItemDescription(expectedDescription:string){
        console.log("CartItemDescription.....")
        const actualDescription = await this.page.textContent('.inventory_item_desc')
        expect(actualDescription).toBe(expectedDescription)
        console.log("actualDescription: "+actualDescription +"\nexpectedDescription: "+expectedDescription)
    }

    async validateCartItemPrice(expectedPrice:string){
        console.log("CartItemPrice....")
        const actualPrice = await this.page.textContent('.inventory_item_price')
        expect(actualPrice).toBe(expectedPrice)
        console.log("actualPrice: "+actualPrice +"\nexpectedPrice: "+expectedPrice)
    }

    async getCartItems(){

    }

    async checkEmptyCart(){
       
    }

    async continueShoppingButtonClick(){
        await this.page.click('#continue-shopping')
        console.log("continue Button clicked..")
    }

    async checkoutButtonClick(){
        await this.page.click('#checkout')
        console.log("Checkout button clicked...")
    }

    async removeBackpackButton(){
        await this.page.click('#remove-sauce-labs-backpack')
        console.log("removed backpack button clicked from cart")
    }
    async getCartTitleSpan():Promise<string>{
        const actualTtile = await this.page.textContent('.title')
        return actualTtile? actualTtile : "NULL";
    }

}