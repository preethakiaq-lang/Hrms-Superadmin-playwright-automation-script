# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Subscription.feature.spec.js >> HRMS super Admin panel userandroles management >> verify subscription page content >> Example #2
- Location: .features-gen\features\Subscription.feature.spec.js:25:9

# Error details

```
Error: page.goto: net::ERR_ABORTED at https://d1q5a1fo39dy90.cloudfront.net/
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
     |                         ^ Error: page.goto: net::ERR_ABORTED at https://d1q5a1fo39dy90.cloudfront.net/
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
  26 |     async remembersessioncheck(){
  27 |         await this.remembersession.check()
  28 | 
  29 |     }
  30 |     async clickSignInbutton() {
  31 |         await this.signInButton.click()
  32 | 
  33 |     }
  34 |     async dologin(username,Password){
  35 |         await this.emailIdInput.fill(username)
  36 |         await this.passwordInput.fill(Password)
  37 |         await this.signInButton.click()
  38 |     }
  39 | }
```