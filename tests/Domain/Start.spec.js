import { test, expect } from "@playwright/test";
import WebSitePage from "../../Domain.pages/WebSitePage";
import loginData from "../../DomainData/loginData.json";
import supplierDetails from "../../Proc_Proc_ObjectRepositery/Documents.Page";

test.describe('grouping tests', () => {
    let url = loginData.url;
    let uun = loginData.user.un;
    let upwd = loginData.user.pwd;
    let aun = loginData.admin.un;
    let apwd = loginData.admin.pwd;

    let page;
    test.beforeAll('login sec', async ({ browser }) => {
        page = await browser.newPage();
        await page.goto(url);
    })
    test('click on domain', async () => {
        let web = new WebSitePage(page);
        await web.fecilityManagement.click();
        await page.waitForTimeout(2000);


    })
})