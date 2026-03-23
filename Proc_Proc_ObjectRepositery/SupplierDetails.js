class SupplierDetails {

    /**
     * 
     * @param {import('@playwright/test').page} page
     */

    constructor(page) {
        this.page = page;
        this.selectFavSupplier = page.locator('#chosenCategoryAll_chosen');
        this.addButton = page.locator('button#addMore');
        this.selectOption = page.locator('//input[@placeholder="Search your favourite Suppliers"]/ancestor::ul/following-sibling::div/ul/li/em[translate(text(),"ABCDEFGHIJKLMNOPQRSSTUVWXYZ","abcdefghijklmnopqrstuvwxyz")="spark"]');
        this.nextButton=page.locator('#nextStep');
    }
    async enterFavSupplier(supplier, time) {
        await this.selectFavSupplier.click();
        await this.page.keyboard.type(supplier);
        await this.page.waitForTimeout(time);
        await this.selectOption.click();
        await this.addButton.click();
    }

}
export default SupplierDetails;