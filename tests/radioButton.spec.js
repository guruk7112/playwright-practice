import {test,expect} from "@playwright/test";

test('radio button',async({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui/radio?sublist=0');
    await page.locator("//input[@value='Upi']").click(); //we can use both click and check for the radio
    await page.waitForTimeout(2000);
  //  console.log(await page.locator("//input[@value='Upi']").isChecked()) //return true
    // await expect(await page.locator("//input[@value='Upi']").isChecked()).toBeTruty();
    await expect(page.locator("//input[@value='Upi']").isChecked()).toBeFalsy();

})
test.only('checkbox',async({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui/checkbox?sublist=0');
    await page.locator('#domain_b').check();
    await page.waitForTimeout(2000);
    //verify checked
    await expect(page.locator('#domain_b')).toBeChecked();
    await page.locator('#domain_b').uncheck();
    await page.waitForTimeout(2000);
    await expect(page.locator('#domain_b')).not.toBeChecked();


})