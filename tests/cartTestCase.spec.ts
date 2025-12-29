import {expect, Page , test} from '@playwright/test'
import {loginPage}  from '../Pages/loginPage'
import { homePage } from '../Pages/homePage'
import { users } from '../Fixtures/testData'
import { CartPage } from '../Pages/cartPage'
import { CheckoutPage } from '../Pages/CheckoutPage'

// TC_001
// Cart page loads successfully showing product(s) with correct details
// TC_002
// Add “Sauce Labs Bike Light” to cart and open cart page
test('Navigate to cart page after adding product(s) & Verify Product Details in Cart',async({page}) => {

    const login = new loginPage(page);
    await login.goto()
    await login.login(users.standard.username,users.standard.password)

    const home = new homePage(page)

    const buttonLabel = await home.getButtonLabel('(//div[@class="pricebar"]/button)[1]')

    if ((await buttonLabel).match('Add to cart')) {
        await home.addToCartButtonClick('(//div[@class="pricebar"]/button)[1]');
    }

    await home.cartButtonClick()
    const cart = new CartPage(page)
    const actualCartTitle = await cart.getCartTitleSpan()
    await expect(actualCartTitle).toBe("Your Cart")
})


// TC_005
// Add Bike Light to cart, then click “Remove”
test('Verify Remove Button Function',async({page}) => {

    const login = new loginPage(page);
    await login.goto()
    await login.login(users.standard.username,users.standard.password)

    const home = new homePage(page)

    const buttonLabel = await home.getButtonLabel('(//div[@class="pricebar"]/button)[1]')

    console.log('buttonLabel: '+buttonLabel)
    console.log("match: "+(buttonLabel).match('Add to cart'))


    if (buttonLabel.match('Add to cart')) {
        await home.addToCartButtonClick('(//div[@class="pricebar"]/button)[1]');
    }

    await home.cartButtonClick()

    
    const cart = new CartPage(page)
    const actualCartTitle = await cart.getCartTitleSpan()
    await expect(actualCartTitle).toBe("Your Cart")
    
    await cart.removeBackpackButton()

    await expect(page.locator('#remove-sauce-labs-backpack')).not.toBeVisible();

})

// TC_006 & TC_002
// On cart page, click “Continue Shopping & Add “Sauce Labs Bike Light” to cart and open cart page”
test('Verify Continue Shopping Link',async({page}) => {

    const login = new loginPage(page);
    await login.goto()
    await login.login(users.standard.username,users.standard.password)

    const home = new homePage(page)

    const buttonLabel = await home.getButtonLabel('(//div[@class="pricebar"]/button)[1]')

    if (buttonLabel.match('Add to cart')) {
        await home.addToCartButtonClick('(//div[@class="pricebar"]/button)[1]');
    }

    await home.cartButtonClick()

    const cart = new CartPage(page)
    const actualCartTitle = await cart.getCartTitleSpan()
    await expect(actualCartTitle).toBe("Your Cart")

    cart.validateCartItemTitle('Sauce Labs Backpack')
    cart.validateCartItemDescription('carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.')
    cart.validateCartItemPrice('$29.99')

    await cart.continueShoppingButtonClick()
    expect(page).toHaveTitle('Swag Labs')

})

// TC_007 & TC_015
// On cart page, click “Checkout” & Add product → go to cart → checkout
test('Verify Checkout Button & Verify Navigation Flow',async({page}) => {

    const login = new loginPage(page);
    await login.goto()
    await login.login(users.standard.username,users.standard.password)

    const home = new homePage(page)

    const buttonLabel = await home.getButtonLabel('(//div[@class="pricebar"]/button)[1]')

    if ((await buttonLabel).match('Add to cart')) {
        await home.addToCartButtonClick('(//div[@class="pricebar"]/button)[1]');
    }

    await home.cartButtonClick()
    const cart = new CartPage(page)
    const actualCartTitle = await cart.getCartTitleSpan()
    await expect(actualCartTitle).toBe("Your Cart")

    
    await cart.checkoutButtonClick()

    const checkout = new CheckoutPage(page)
    const actualcheckoutPageTitle = checkout.validateSpanTitle('Checkout: Your Information')
    // expect(page.title).toBe('Checkout: Your Information')

})

// TC_008
// Add multiple products to cart
test('Verify Cart Total Calculation',async({page}) => {

     const login = new loginPage(page);
    await login.goto()
    await login.login(users.standard.username,users.standard.password)

    const home = new homePage(page)

    const buttonLabel = await home.getButtonLabel('(//div[@class="pricebar"]/button)[1]')
    const buttonLabe2 = await home.getButtonLabel('(//div[@class="pricebar"]/button)[2]')
    console.log("buttonLabel: "+buttonLabel +"\nbuttonLabe2: "+buttonLabe2)

    if (buttonLabel.match('Add to cart')) {
        await home.addToCartButtonClick('(//div[@class="pricebar"]/button)[1]');
    }
    await page.waitForTimeout(2000)
    if (buttonLabe2.match('Add to cart')) {
        await home.addToCartButtonClick('(//div[@class="pricebar"]/button)[2]');
    }

    page.screenshot()
    await home.cartButtonClick()

    const cart = new CartPage(page)
    const actualCartTitle = await cart.getCartTitleSpan()
    await expect(actualCartTitle).toBe("Your Cart")

    expect(page.locator('.cart_item')).toHaveCount(2)

})


// TC_009
// Do not add any product, navigate to cart page
test('Verify Empty Cart Behavior',async({page}) => {

     const login = new loginPage(page);
    await login.goto()
    await login.login(users.standard.username,users.standard.password)

    const home = new homePage(page)

    const buttonLabel = await home.getButtonLabel('(//div[@class="pricebar"]/button)[1]')
    const buttonLabe2 = await home.getButtonLabel('(//div[@class="pricebar"]/button)[2]')
    if (buttonLabel.match('Remove')) {
        await home.addToCartButtonClick('(//div[@class="pricebar"]/button)[1]');
    }
    if (buttonLabe2.match('Remove')) {
        await home.addToCartButtonClick('(//div[@class="pricebar"]/button)[1]');
    }

    await home.cartButtonClick()

    const cart = new CartPage(page)
    const actualCartTitle = await cart.getCartTitleSpan()
    await expect(actualCartTitle).toBe("Your Cart")
    expect(page.locator('.cart_item')).not.toBeVisible()
})
