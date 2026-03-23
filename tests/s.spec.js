import {test} from '@playwright/test';

test('s',async({browser})=>{
    let context=await browser.newContext();
    let page=context.newPage();
    console.log(await context.cookies()); //op [] empty array

    await page.goto('https://google.com'); 
    console.log(await context.cookies());    //cookes key and values

    let time=new Date().getTime();
    (await page).screenshot({path:`example${time}.png`});
})
const browser=await chromium.launch();

await page.locator('//input[@id="phone"]').isVisible(); //return false

await page.locator('//input[@id="phone"]').fill('a');
await page.locator('//input[@id="phone"]').isVisible(); //return true

