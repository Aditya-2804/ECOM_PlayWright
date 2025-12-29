import { Page } from "@playwright/test"
import { homePage } from "./homePage";


export class loginPage{

    constructor(private page: Page){}

    async goto(){
        console.log("Opening Browser URL")
        await this.page.goto('/');
    }

    async login(username:string, passwoord: string){
        console.log("Log In Page")
        await this.page.fill('#user-name',username);
        await this.page.fill('#password',passwoord)
        console.log("Added Username & Passsword")
        await this.page.click('#login-button')
        console.log("login Button clicked")
    }
}