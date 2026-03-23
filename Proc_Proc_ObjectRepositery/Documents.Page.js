class Documents {


    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.selectFile = page.locator('#rftUploadDocument');
        this.fileDescription = page.locator('#docDescription');
        this.internalCb = page.locator('input#internal');
        this.uploadFileButton = page.locator('#uploadRftDoc');
        this.nextButton=page.locator('input#nextStep');
    }
    async uploadFile(uploadFile) {
        await this.selectFile.setInputFiles(uploadFile);
    }
    async clickOnInternalCb() {
        await this.internalCb.check();
    }
}
export default Documents;