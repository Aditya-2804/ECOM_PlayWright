import { expect, Page,test } from "@playwright/test";
import { OverViewPage } from "../Pages/OverviewPage";

test('Navigating to Checkout: Overview', async({page}) =>{

    const overview = new OverViewPage(page)
    await overview.navigatetoOverviewPage()
    await overview.validateOverviewTitle('Checkout: Overview')
})

test('verify Cancel Button', async ({page}) => {

    const overview = new OverViewPage(page)
    await overview.navigatetoOverviewPage()
    await overview.validateOverviewTitle('Checkout: Overview')
    await overview.cancelButtonClick()
    await expect(page).toHaveTitle('Swag Labs')

})

test('verify finish Button', async ({page}) => {

    const overview = new OverViewPage(page)
    await overview.navigatetoOverviewPage()
    await overview.validateOverviewTitle('Checkout: Overview')
    await overview.verifyButtonClick()
    const actualTitle = await page.textContent('.title')
    await expect(actualTitle).toBe('Checkout: Complete!')
})
