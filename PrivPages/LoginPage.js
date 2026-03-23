class LoginPage {

    constructor(page){
        this.page = page;
        this.loginInput = page.locator("#username");
        this.passwordInput = page.locator("input#password");
        this.loginButton = page.locator("#loginSigninBtn");
    }

    async loginToApp(username, password){
        await this.loginInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}

export default LoginPage;