class LoginPage{

    constructor(page){
        this.page=page;
       // this.loginLink= page.locator("//a[text()='Login']");
        this.usernameTf=page.locator("#username");
        this.passwordTf=page.locator("#password");
        this.loginButton=page.locator("button#loginSigninBtn");
    }

    async  LoginToApp(username,password){
        await this.usernameTf.fill(username);
        await this.passwordTf.fill(password);
        await this.loginButton.click();
    }

}
export default LoginPage;