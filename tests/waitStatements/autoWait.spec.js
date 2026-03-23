import {test} from "@playwright/test";

test.use({actionTimeout:5000})
test.only('check autowait',async({page})=>{
    await page.goto('https://practicetestautomation.com/practice-test-login/');
    await page.locator("//input[@id='ussernam']").click({timeout: 2000}) //failed after 2000ms;
})
test('autowait',async({page})=>{   //Error: Timeout 30000ms exceeded.
    await page.goto('https://practicetestautomation.com/practice-test-login/');
    await page.locator("//input[@id='usernam']").fill('failed'); //failed after 30000ms 
})
