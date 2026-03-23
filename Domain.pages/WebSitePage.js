class WebSitePage{

    constructor(page){
        this.page=page;
        this.fecilityManagement=page.locator("//a[contains(text(),'User Registration & Login and User Management System')]");
    }
}
export default WebSitePage;