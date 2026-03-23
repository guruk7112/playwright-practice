import { test } from "@playwright/test";

test('using press keyboard property', async ({ page }) => {
    // await page.goto('https://demoapps.qspiders.com/ui?scenario=1');
    // await page.locator('#name').fill('pavana');
    // await page.waitForTimeout(2000);

    // //type
    // await page.locator('#name').type('pavana');
    // await page.type('#name', 'pavana');
    // await page.locator('#name').click();
    // await page.keyboard.type('pavana');
    // await page.waitForTimeout(2000);

    // //insertText
    // await page.locator('#name').click();
    // await page.keyboard.insertText('pavana');
    // await page.waitForTimeout(2000);

    //down and up()
   await page.goto('https://demoapps.qspiders.com/ui?scenario=1');
//    await page.locator('#name').click();
//     await page.keyboard.down('Space');
//     await page.keyboard.up('Space');
//     await page.keyboard.down('R');
//     await page.keyboard.up('R');
//     await page.waitForTimeout(2000);

//     //press
//     await page.keyboard.press('Tab');
//     await page.keyboard.type('user@email.com');
//     await page.keyboard.press('Control+A'); //Control+A+B
//     await page.keyboard.press('Control+C');
//     await page.keyboard.press('Tab');
//     await page.keyboard.press('Control+V');
//     await page.waitForTimeout(3000);

})
test.only('scrolling with keyboard actions',async({page})=>{
    await page.goto('https://www.amazon.in/');

    for(let index=0;index<10;index++){
    await page.keyboard.press('ArrowDown'); //click only once
    await page.waitForTimeout(2000);
    } 

       for(let index=0;index<6;index++){
    await page.keyboard.press('ArrowUp'); //click only once
    await page.waitForTimeout(2000);
    } 
})