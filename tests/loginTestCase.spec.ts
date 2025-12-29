import test, { expect, Page } from "@playwright/test";
import { loginPage } from "../Pages/loginPage";
import { users,products } from "../Fixtures/testData"
import { beforeEach } from "node:test";




test("LogIn Test with Standard User",async({page}) =>{
    const login = new loginPage(page);
    await login.goto();
    await login.login(users.standard.username,users.standard.password)
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    await expect(page).toHaveTitle('Swag Labs')
    // await expect(page.locator("")).toHaveText('')
})

test("Loggin In using Locked User", async({page}) =>{
    const login = new loginPage(page);
    await login.goto();
    await login.login(users.locked.username,users.locked.password)
    console.log(await page.textContent('//h3[@data-test="error"]'))
    await expect(page.locator('//h3[@data-test="error"]')).toHaveText('Epic sadface: Sorry, this user has been locked out.')
}  )