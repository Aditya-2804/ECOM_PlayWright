import { Page, expect } from "@playwright/test";

export class ProductPage{


    constructor(private page:Page){}

    async validateProductTitleText(expectedTitle:string){
        const actualTitle = await this.page.textContent('//div[@class="inventory_details_name large_size"]')
        await expect(expectedTitle).toBe(actualTitle)
        console.log("actualTitle: "+actualTitle +"\nexpectedTitle: "+expectedTitle)

    }

    async validateProductDescriptionText(expectedDescription:string){
        const actualDescription = await this.page.textContent('//div[@class="inventory_details_desc large_size"]')
        await expect(expectedDescription).toBe(actualDescription)
        console.log("actualDescription: "+actualDescription +"\nexpectedDescription: "+expectedDescription)

    }

    async validateProductPriceText(expectedPrice:string){
        const actualPrice = await this.page.textContent('//div[@class="inventory_details_price"]')
        expect(actualPrice).toBe(expectedPrice)
        console.log("actualPrice: "+actualPrice +"\nexpectedPrice: "+expectedPrice)

    }

}