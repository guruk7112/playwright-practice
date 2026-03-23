class signUp{
     
    constructor(page){
      this.nameTf=    page.locator('#name');
      this.emailTf=page.locator('#email');
      this.passwordTf=page.locator("#password");
      this.repasswordTf=page.locator("#cpassword");
      this.contactnoTf=page.locator("#txtpassword");
      this.maleRadio=page.locator("//input[@type='radio' and @value='m']");
      this.fradio=page.locator("//input[@type='radio' and @value='f']");
      this.submitButton=page.getByRole("button",{name:"submit"});
    }
}
export default signUp;