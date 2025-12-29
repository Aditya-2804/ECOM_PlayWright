import {expect, Locator, Page} from "@playwright/test"
import { users,products } from "../Fixtures/testData"
import { loginPage } from "./loginPage"
import { log } from "node:console";
import { execPath } from "node:process";


export class homePage{


    constructor(private page: Page){}


    async addToCartButtonClick(element:string){
        console.log("addToCartButtonClick")
        await this.page.locator(element).click()
    }

    async getCartBadgeNumber(): Promise<number>{
        const text = await this.page.locator('//span[@class="shopping_cart_badge"]').textContent();
        return text? parseInt(text) : 0;
    }

    async getButtonLabel(element:string):Promise<string>{
        const text = await this.page.locator(element).textContent()
        return text? text : "NULL";
    } 

    async cartButtonClick(){
        await this.page.locator('#shopping_cart_container').click()
        console.log("Cart button clicked")
    }

    async logout(){

        await this.page.locator('#react-burger-menu-btn').click();
        await this.page.waitForTimeout(1000)
        await this.page.locator('#logout_sidebar_link').click()

        console.log("Logging out.....")
        expect(this.page).toHaveTitle('Swag Labs')
        expect(this.page).toHaveURL('https://www.saucedemo.com/')
        expect(this.page.locator('//div[@class="login_logo"]')).toHaveText('Swag Labs');
    }

}