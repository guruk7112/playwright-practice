class landingPage{

    constructor(page){ //without page we cannot get the locator
        this.page=page;
      this.signUpLink=   page.locator('//a[@class="btn btn-primary btn-xl rounded-pill mt-5"]');



    }
}
export default landingPage;