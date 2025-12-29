import { test,Expect,Page, expect } from "@playwright/test";
import { CheckoutPage } from "../Pages/CheckoutPage";
import { CartPage } from "../Pages/cartPage";
import { checkPrime } from "node:crypto";
import { OverViewPage } from "../Pages/OverviewPage";

test('validating Page Loads',async({page}) => {
    
    const  checkout = new CheckoutPage(page)
    await checkout.navigateToCheckoutPage()
    await checkout.validateSpanTitle('Checkout: Your Information')
})

test('Adding information', async({page}) => {

    const  checkout = new CheckoutPage(page)
    await checkout.navigateToCheckoutPage()
    await checkout.fillCheckOutInfo('Aditya','Naik','341 001')
    await checkout.continueButtonClick()

    const overview = new OverViewPage(page)
    overview.validateOverviewTitle('Checkout: Overview')
    

})

test('Passing Blank information', async({page})=> {
    const  checkout = new CheckoutPage(page)
    await checkout.navigateToCheckoutPage()
    await checkout.fillCheckOutInfo('','','')
    await checkout.continueButtonClick()
    await checkout.validateErrormessage('Error: First Name is required')

})

test('Verify Cancel button', async({page}) => {

    const cheeckout = new CheckoutPage(page)
    await cheeckout.navigateToCheckoutPage()
    await cheeckout.cancelButtonClick()

    const cart = new CartPage(page)
    const actualcardTitle= await cart.getCartTitleSpan();
    expect(actualcardTitle).toBe('Your Cart')
    
})