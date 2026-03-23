
class EventDetails {

    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.eventId = page.locator("//label[contains(text(),' Event Id')]/parent::div/following-sibling::div/p");
        this.urgentEventCb = page.locator('#urgentEvent1');
        this.enableNameMaskingCb = page.locator('#viewSupplerName');
        this.unmaskingInput = page.getByPlaceholder('Select Unmask Owners');
        this.unmaskSelecttDd = page.locator('//select[@id="unMaskedUser"]');
        this.refrenceNumberInput=page.locator('#referanceNumber');
        this.eventNameTf=page.locator('#eventName');
        this.startAndEndCalenderTf=page.locator('input#daterangepicker-time');
        this.startDateApplyButton=page.locator("//button[text()='Apply']");
        this.publishDataTf=page.locator('#eventPublishDate');
        this.publishTime=page.locator('#eventPublishTime');
        this.validtyDayInput=page.locator('input#idValidityDays');
        this.eventCategor=page.locator("//input[@id='industCat']/parent::div/ul/li");
        this.nextButton=page.locator('input#submitStep1EventDetail');
        this.allAddingSupplierDuringOngoingEvent=page.locator('#addSupplier1');
    }

    async getEventId() {
        return await this.eventId.textContent();
    }
    async selectUnmaskOwner(unmaskOwner) {
        await this.enableNameMaskingCb.click();
        await this.unmaskingInput.fill(unmaskOwner);
        await this.unmaskSelecttDd.selectOption(unmaskOwner)
    }
    async enableUrgentCheckbox() {
      await  this.urgentEventCb.check();
    }
    async eventCategorySelectAll(){
    await this.eventCategor.first().waitFor({state:'visible'});
    //await this.eventCategor.all();
      let items=  await this.eventCategor.all();
        for(let cat of items){
            await cat.click();
        }
    }
}
export default EventDetails;