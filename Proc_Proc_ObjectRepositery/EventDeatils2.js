class EventDetails2{

    constructor(page){
        this.page=page;
        this.businessUnitDD=page.locator("//span[contains(text(),'Select Business Unit')]");
        this.businessUnit1=page.locator("(//li[contains(text(),'Select Business Unit')]/following-sibling::li)[1]");
        this.scehduleOfRate=page.locator("input#scheduleOfRate2");
        this.nextButton2=page.locator("input#nextStep");

    }
    async businessUnitSelect(){
        await this.businessUnitDD.click();
        await this.businessUnit1.click();
    }
}
export default EventDetails2;