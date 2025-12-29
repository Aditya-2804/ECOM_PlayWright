import {test, Page, expect} from "@playwright/test";
import { users,products } from "../Fixtures/testData"
import { loginPage } from "../Pages/loginPage";
import { homePage } from "../Pages/homePage";
import { log } from "node:console";
import { CartPage } from "../Pages/cartPage";
import { ProductPage } from "../Pages/ProductPage";


test("Check page title", async({page}) =>{

    const logIn = new loginPage(page)
    await logIn.goto()
    await logIn.login(users.standard.username,users.standard.password);
    await expect(page).toHaveTitle("Swag Labs")

})

// TC_006 & TC_012
// Click "Add to cart" for a product & Click "Add to cart" for Sauce Labs Backpack
test("Add a single product to the cart & Verify Add to Cart Button State", async({page}) => {

    const logIn = new loginPage(page)
    await logIn.goto();
    await logIn.login(users.standard.username,users.standard.password);

    const home = new homePage(page);
    // await page.waitForTimeout(2000)
    await home.addToCartButtonClick('(//div[@class="pricebar"]/button)[1]')
      
    expect(await home.getCartBadgeNumber()).toBe(1)
    expect(await home.getButtonLabel('(//div[@class="pricebar"]/button)[1]')).toBe('Remove')

})

// TC_007
// Click "Add to cart" for Bike Light and T-Shirt
test("Add a Multiple product to the cart", async({page}) => {

    const logIn = new loginPage(page)
    await logIn.goto()
    await logIn.login(users.standard.username,users.standard.password);

    const  home = new homePage(page)
    await page.waitForTimeout(1000)
    await home.addToCartButtonClick('(//div[@class="pricebar"]/button)[1]');
    await home.addToCartButtonClick('(//div[@class="pricebar"]/button)[2]');

    const badgeNumber = await home.getCartBadgeNumber();
    await expect(badgeNumber).toBe(2)
})

// TC_008
// Add Backpack to cart then click "Remove"
test("Remove Product from Cart", async({page}) => {

    const logIn = new loginPage(page)
    await logIn.goto();
    await logIn.login(users.standard.username,users.standard.password);

    const home = new homePage(page);
    await page.waitForTimeout(1000)
    await home.addToCartButtonClick('(//div[@class="pricebar"]/button)[1]');
    
    const beforeCartCount =await home.getCartBadgeNumber();
    console.log("beforeCartCount: "+beforeCartCount)

    await home.addToCartButtonClick('(//div[@class="pricebar"]/button)[2]');
    await page.waitForTimeout(1000)
    const afterSecondClick = await home.getCartBadgeNumber()
    expect(afterSecondClick).toBe(2)
    await page.waitForTimeout(2000)
    await home.addToCartButtonClick('(//div[@class="pricebar"]/button)[2]');
    await page.waitForTimeout(2000)
    const afterCartCount = await home.getCartBadgeNumber()
    expect(afterCartCount).toBe(beforeCartCount)

})

// TC_010
// Cart page opens showing selected product(s) with correct details
test("Verify cart Navigation", async({page}) => {

    const logIn = new loginPage(page)
    await logIn.goto();
    await logIn.login(users.standard.username,users.standard.password);

    const home = new homePage(page);
    await page.waitForTimeout(1000)

    const buttonLabel = await home.getButtonLabel('(//div[@class="pricebar"]/button)[1]')

    if ((await buttonLabel).match('Add to cart')) {
        await home.addToCartButtonClick('(//div[@class="pricebar"]/button)[1]');
    }

    await home.cartButtonClick()

    await expect(page.getByText("Sauce Labs Backpack")).toBeVisible();
})

test('Verify Product Details Page', async({page}) =>{

    const logIn = new loginPage(page)
    await logIn.goto();
    await logIn.login(users.standard.username,users.standard.password);

    const home = new homePage(page);
    page.getByText('Sauce Labs Backpack').click();

    const product = new ProductPage(page);
    await product.validateProductTitleText('Sauce Labs Backpack')
    await product.validateProductDescriptionText('carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.')
    await product.validateProductPriceText('$29.99')


})

// TC_015
// User is logged out and redirected to login page
test("Verify Logout Functionality", async({page}) => {

    const logIn = new loginPage(page)
    await logIn.goto()
    await logIn.login(users.standard.username,users.standard.password);

    const home =new homePage(page)
    await page.waitForTimeout(2000)
    await home.logout()
})