import {test} from "@playwright/test";

test("hard coded wait", async({page})=>{
    await page.goto('https://practicetestautomation.com/practice-test-login/');
    await page.waitForTimeout(2000);
    await page.locator('#username').fill('student');
    await page.waitForTimeout(2000);
    await page.locator('#password').fill('Password123');
    await page.waitForTimeout(2000);
    await page.locator('button#submit').click();
})
test.only('',async({page})=>{
    await page.goto('https://www.amazon.in/');
    await page.locator('input#twotabsearchtextbox').fill('shoes');
    await page.waitForTimeout(3000); //after adding this line o/p all the auto suggestions 
 let a=   await page.locator('//div[@role="row"]').allTextContents();
 
 console.log(a); //o/p auto suggestion speed does not match so output was empty array []


})