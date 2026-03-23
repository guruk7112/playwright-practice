class CreateEvent{

    constructor(page){
        this.page=page;
        this.newEvent=page.locator('a#tabTemplateId');
        this.createFromBlank=page.locator("div#createBlankSubmit");
    }
}
export default CreateEvent;