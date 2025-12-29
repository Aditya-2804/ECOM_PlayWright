import { Page, expect } from "@playwright/test";
import { loginPage } from "./loginPage";
import { users } from "../Fixtures/testData";
import { homePage } from "./homePage";
import { CartPage } from "./cartPage";

export class CheckoutPage{

    constructor(private page:Page){}


    async navigateToCheckoutPage(){

        const login = new loginPage(this.page)
        await login.goto()
        await login.login(users.standard.username,users.standard.password)

        const home = new homePage(this.page)
        const buttonLabel = await home.getButtonLabel('(//div[@class="pricebar"]/button)[1]')
        console.log('buttonLabel: '+buttonLabel)
        if (buttonLabel.match('Add to cart')) {
            await home.addToCartButtonClick('(//div[@class="pricebar"]/button)[1]');
            console.log('clicking: '+buttonLabel)
        }
        
        await home.cartButtonClick()
        
        const cart = new CartPage(this.page)
        const actualCartTitle = await cart.getCartTitleSpan()
        expect(actualCartTitle).toBe("Your Cart")

        await this.page.waitForTimeout(1000)
        await cart.checkoutButtonClick()


    }

    async fillCheckOutInfo(fName:string, lName:string, postalCode:string){
        console.log("Filling out Checkout information")
        await this.page.fill('#first-name',fName)
        await this.page.fill('#last-name',fName)
        await this.page.fill('#postal-code',fName)
    }

    async continueButtonClick(){
        console.log("continue button clicked")
        await this.page.click('#continue')
    }

    async cancelButtonClick(){
        await this.page.click('#cancel')
        console.log("cancel button clicked")

    }

    async validateSpanTitle(expectedCheckOutTitle:string){
        const actualCheckoutTitle =await this.page.textContent('.title')
        expect(actualCheckoutTitle).toBe(expectedCheckOutTitle)
        console.log("actualCheckoutTitle: "+actualCheckoutTitle +"\nexpectedCheckOutTitle: "+expectedCheckOutTitle)


    }

    async validateErrormessage(expectedErrorMessage:string){
        const actualErroMessage = await this.page.textContent('//h3[@data-test="error"]')
        await expect(actualErroMessage).toBe(expectedErrorMessage)
        console.log("actualErroMessage: "+actualErroMessage +"\nexpectedErrorMessage: "+expectedErrorMessage)
    }

}