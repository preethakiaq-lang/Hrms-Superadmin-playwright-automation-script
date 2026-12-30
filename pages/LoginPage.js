import {expect} from '@playwright/test'

export class LoginPage{
    constructor(page) {
        this.page=page;
        this.hrmsheading = page.locator("//div[@class='flex items-center gap-3 mb-2']")
        this.emailIdInput = page.locator("//input[@type='email']")
        this.passwordInput = page.getByPlaceholder('••••••••')
        this.passwordToggleButton = this.passwordInput.locator('xpath=following-sibling::button')
        this.remembersession = page.locator("//input[@type='checkbox']")             
        this.signInButton = page.locator("//button[@type='submit']")
        this.errormessage = page.locator("//*[@class='Toastify__toast-container Toastify__toast-container--top-right']")
    }

    async navigateToLoginPage() {
        await this.page.goto('https://d1q5a1fo39dy90.cloudfront.net/')
    }

    async enterEmailid(Emailid) {
        await this.emailIdInput.fill(Emailid)
    }

    async enterPassword(Password) {
       await this.passwordInput.fill(Password) 
    }

    async showPassword(){
        await this.passwordToggleButton.click()
    }

    async remembersessioncheck(){
        await this.remembersession.check()

    }
    async clickSignInbutton() {
        await this.signInButton.click()

    }
    async dologin(username,Password){
        await this.emailIdInput.fill(username)
        await this.passwordInput.fill(Password)
        await this.signInButton.click()
    }
}