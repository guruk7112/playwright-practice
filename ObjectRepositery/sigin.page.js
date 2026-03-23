class sigin{

    constructor(page){
        this.emailTf=page.locator('#txtusername');
        this.pwdTf=page.locator('#txtpassword')
        this.loginButton=page.getByRole("button",{name:"login"});
    }
}
export default sigin;