import { test } from "@playwright/test";

test('creating manuly tabs', async ({ browser }) => {
    //creating multi tabs manuly using script

    //way of creating multiple tabs
    let context = await browser.newContext();
    let page1 = await context.newPage(); //new tab
    await page1.goto('https://www.flipkart.com/');
    let page2 = await context.newPage();
    await page2.goto('https://www.amazon.in/');
    await page1.waitForTimeout(2000)

})
test('new tab via user actions', async ({ browser }) => {
    let context = await browser.newContext();
    let page1 = await context.newPage(); //new tab
    test.slow();

    //new tab via useractions
    await page1.goto('https://www.flipkart.com/search?q=shoes&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=on&as=off');
    await page1.click('(//a[contains(@class,"atJtCj")])[1]', { force: true });
    await page1.waitForTimeout(2000);

    await page1.goto('https://www.redbus.in/');
    await page1.click("//a[text()='Contact us']");
    await page1.click('#account_dd');  //o/p  waiting for locator('#account_dd')


})
test('handling multiple tabs', async ({ browser }) => {
    let context = await browser.newContext();
    let page = await context.newPage();

    await page.goto('https://www.redbus.in/');


    let [page2] = await Promise.all([page.waitForEvent('popup'),
    page.click("//a[text()='Contact us']")
    ])
    await page.waitForTimeout(2000);
    console.log(page2.url());
})
test('tow', async ({ browser }) => {
    let context = await browser.newContext();
    let page = await context.newPage();

    await page.goto('https://www.redbus.in/');

    let [page2] = await Promise.all([
        page.waitForEvent('popup'),
        page.click("//a[text()='Contact us']")])
    await page2.click('#account_dd');
})
test.only('handling multiple windows', async ({ browser }) => {
    let context = await browser.newContext();
    let page = await context.newPage();

    await page.goto('https://demoapps.qspiders.com/ui/browser/multipleWindow?sublist=2');
    let [page2] = await Promise.all([page.waitForEvent('popup'),
    page.click("//button[text()='Shop Now']")])

    await page2.click("//button[text()='Add to Cart']");
    let title1=await page.title();
    await expect(await page2.title()).toBe(title1);
})

