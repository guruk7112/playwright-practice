class loginPage{//instance of object /createing an object.

    constructor(page){
   this.usernameTextField= page.locator("#username"); //storing in a variable/property.
   this.passwordTextField=page.locator("#input#password");
   this.submitButton=page.locator("button#submit");
    }

}
export default loginPage;
