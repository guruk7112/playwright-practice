import { test } from "@playwright/test";
import LoginPage from "../../Proc_Proc_ObjectRepositery/LoginPage";
import commondata from "../../testData/Priv_config_data/commondata.json"
import HomePage from "../../Proc_Proc_ObjectRepositery/Home.page";
import CreateEvent from "../../Proc_Proc_ObjectRepositery/createEvent.page";
import EventDetails from "../../Proc_Proc_ObjectRepositery/EventDetails.page";
import EventDetails2 from "../../Proc_Proc_ObjectRepositery/EventDeatils2";
import Documents from "../../Proc_Proc_ObjectRepositery/Documents.Page";
import SupplierDetails from "../../Proc_Proc_ObjectRepositery/SupplierDetails";

test.describe('create event', () => {
    let url = commondata.url;
    let un = commondata.username;
    let pwd = commondata.password;

    let page;
    test.beforeAll('login to application', async ({ browser }) => {
        page = await browser.newPage();
        await page.waitForTimeout(2000);

        await page.goto(url)
        await page.waitForTimeout(2000);


        let login = new LoginPage(page);
        await login.usernameTf.fill(un);
        await login.passwordTf.fill(pwd);
        await login.loginButton.click();
    })
    test('navigate to event details page', async () => {
        test.slow();
        let home = new HomePage(page);
        await home.createRfqEvent();

        let event = new CreateEvent(page);
        await event.createFromBlank.click();

        let details = new EventDetails(page);
        await details.enableUrgentCheckbox();
        await details.allAddingSupplierDuringOngoingEvent.click();
        let eventId = await details.getEventId();

        await details.refrenceNumberInput.fill(eventId);
        await details.eventNameTf.fill('gruu' + Math.floor(Math.random(100) + 1));
        /*
        select date after 4 days
        */
        let day = await new Date().getDate() + 4;
        await details.startAndEndCalenderTf.click();
        await page.locator(`(//label[text()='From']/ancestor::div/*/*/table/tbody/tr/td[text()='${day}'])[4]`).click();
        await details.startDateApplyButton.click();
        let day1 = await new Date().getDate() + 1;
        await details.publishDataTf.click();
        await page.locator(`//div[@id='ui-datepicker-div']/table/tbody/tr/td/a[text()='${day1}']`).click();
        await details.publishTime.click();
        await details.validtyDayInput.fill(`${day1.toString()}`);
        await page.waitForTimeout(2000);
        await details.eventCategorySelectAll();
        await details.nextButton.click();


        await page.waitForTimeout(4000);
    })
    test('eventDetails2 Section', async () => {
        let details2 = new EventDetails2(page);
        await details2.businessUnitSelect();
        await details2.scehduleOfRate.click();
        await details2.nextButton2.click();

    });
    test('documents', async () => {
        let doc = new Documents(page);
        await doc.uploadFile('testData/data.xlsx');
        await doc.fileDescription.fill('internal file is uploaded successfully')
        await doc.uploadFileButton.waitFor();
        await doc.uploadFileButton.click();
        await page.waitForTimeout(500);
        await doc.uploadFile('testData/data.xlsx');
        await doc.fileDescription.fill('external file is updated successfully');
        await doc.uploadFileButton.click();
        await doc.nextButton.click();
        await page.waitForTimeout(4000);
    })

    test('supplier Details', async () => {
        let supplier = new SupplierDetails(page);
        await supplier.enterFavSupplier('spark', 1000);
        await supplier.nextButton.click();
    })
    test('meeting', async()=>{
        
    })
})
