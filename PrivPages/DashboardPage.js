import { expect } from '@playwright/test';

class DashboardPage {

    constructor(page){
        this.page = page;
        this.logoutLink = page.locator('#logout-btn');
        this.createButton = page.locator("//span[normalize-space()='Create']");
        this.rfqEvent = page.locator("//span[normalize-space()='Request for Quotation']");
    }

    async startRfqEvent(){
         await this.createButton.click();
         await this.rfqEvent.click();
    }
}

export default DashboardPage;