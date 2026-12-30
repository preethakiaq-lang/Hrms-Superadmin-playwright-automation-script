# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Analyticsandreports.feature.spec.js >> HRMS super Admin panel Notification module >> Verify Total Organizations card count with page content
- Location: .features-gen\features\Analyticsandreports.feature.spec.js:16:7

# Error details

```
Error: page.goto: Target page, context or browser has been closed
Call log:
  - navigating to "https://d1q5a1fo39dy90.cloudfront.net/", waiting until "load"

```

# Test source

```ts
  1  | import {expect} from '@playwright/test'
  2  | 
  3  | export class LoginPage{
  4  |     constructor(page) {
  5  |         this.page=page;
  6  |         this.hrmsheading = page.locator("//div[@class='flex items-center gap-3 mb-2']")
  7  |         this.emailIdInput = page.locator("//input[@type='email']")
  8  |         this.passwordInput = page.locator("//input[@type='password']")
  9  |         this.remembersession = page.locator("//input[@type='checkbox']")             
  10 |         this.signInButton = page.locator("//button[@type='submit']")
  11 |         this.errormessage = page.locator("//*[@class='Toastify__toast-container Toastify__toast-container--top-right']")
  12 |     }
  13 | 
  14 |     async navigateToLoginPage() {
> 15 |         await this.page.goto('https://d1q5a1fo39dy90.cloudfront.net/')
     |                         ^ Error: page.goto: Target page, context or browser has been closed
  16 |     }
  17 | 
  18 |     async enterEmailid(Emailid) {
  19 |         await this.emailIdInput.fill(Emailid)
  20 |     }
  21 | 
  22 |     async enterPassword(Password) {
  23 |        await this.passwordInput.fill(Password) 
  24 |     }
  25 | 
  26 |     async showPassword(){
  27 |         await this.passwordToggleButton.click()
  28 |         await expect(this.passwordInput).toHaveAttribute("type", "text")
  29 |     }
  30 | 
  31 |     async remembersessioncheck(){
  32 |         await this.remembersession.check()
  33 | 
  34 |     }
  35 |     async clickSignInbutton() {
  36 |         await this.signInButton.click()
  37 | 
  38 |     }
  39 |     async dologin(username,Password){
  40 |         await this.emailIdInput.fill(username)
  41 |         await this.passwordInput.fill(Password)
  42 |         await this.signInButton.click()
  43 |     }
  44 | }
```