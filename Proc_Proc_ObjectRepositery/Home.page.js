class HomePage{
    
    constructor(page){
        this.getStartedButton=page.locator("//a[text()='Get started']");
        this.createButton=page.locator("//span[text()='Create']");
        this.rfqEvent=page.locator("//span[text()='(RFQ)']");
    }

    async createRfqEvent(){
        await this.createButton.click();
        await this.rfqEvent.click();
    }
}
export default HomePage;