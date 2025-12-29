import { Page,expect } from "@playwright/test";
import { CheckoutPage } from "./CheckoutPage";

export class OverViewPage{

    constructor(private page:Page){}

    async navigatetoOverviewPage(){
        const checkout = await new CheckoutPage(this.page)
        await checkout.navigateToCheckoutPage()
        await checkout.fillCheckOutInfo("Aditya","Naik","341021")
        await checkout.continueButtonClick()
    }

    async validateOverviewTitle(expectedTitle:string){
        console.log("validateOverviewTitle")
        const actualTitle = await this.page.textContent('.title')
        await expect(actualTitle).toBe(expectedTitle)
        console.log("actualTitle: "+actualTitle+"\nexpectedTitle: "+expectedTitle)
    }

    async cancelButtonClick(){
        
        await this.page.click('#cancel')
        console.log("Cancel button clicked")
    }

    async verifyButtonClick(){
        await  this.page.click('#finish')
        console.log("verify button clicked")
    
    }

}