export class LoginPage{
    constructor(page){
        this.page=page
        this.username=page.locator("#user-name");
        this.password=page.locator("#password");
        this.loginbutton=page.locator("#login-button");
        this.errorMessage=page.locator("[data-test='error']");
    }
    async login(username,password){
        await this.page.goto("https://www.saucedemo.com/");
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginbutton.click();
    }
}