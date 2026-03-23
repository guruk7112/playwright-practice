import {test, expect} from "@playwright/test";

const searchItems=['laptop','gift card', 'smartphone','monitor'];

//using for of loop
/*for(const items of searchItems){

test(`searc text for ${items}`,async({page})=>{
    await page.goto('https://demowebshop.tricentis.com/login');
    await page.locator('#small-searchterms').fill(items);
    await page.locator('(//input[@value="Search"])[1]').click();
    await expect.soft(page.locator('h2 a')).toContainText(items,{ignoreCase:true});
})
}*/

//using forEach function
//takes input as item or index
searchItems.forEach((items)=> {
console.log(items);

test(`searc text for ${items}`,async({page})=>{
    await page.goto('https://demowebshop.tricentis.com/login');
    await page.locator('#small-searchterms').fill(items);
    await page.locator('(//input[@value="Search"])').first().click();
    await expect.soft(page.locator('h2 a').nth(0)).toContainText(items,{ignoreCase:true});
})

});
//from searchItem it takes item
