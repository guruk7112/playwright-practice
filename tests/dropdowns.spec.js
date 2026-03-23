import { test, expect } from "@playwright/test";

test('dropdown', async ({ page }) => {
    await page.goto('https://demoapps.qspiders.com/ui/dropdown');
    //visible text, index, value we can select
    await page.locator('#select3').selectOption({ value: 'Poland' }); //selecting by value
    await page.waitForTimeout(2000);
    await page.locator('#select3').selectOption({ label: 'India' });//label/visible text
    await page.waitForTimeout(2000);
    await page.locator('#select3').selectOption({ index: 7 });
    await page.waitForTimeout(2000);
    await page.locator('#select3').selectOption('Japan');
    await page.waitForTimeout(2000);

})
test('multi select option', async ({ page }) => {
    await page.goto('https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1');
    await page.locator('#select-multiple-native').selectOption([{ value: 'Mens Cotton Jacket' },
    { value: 'Mens Casual Premium Slim Fit T-Shirts ' },
    { index: 4 }]);
    //or [{index:'lkadj'},{index:'ere'}] or [{label:'skdfj'},{label:'erw'}]
    //or['valkd','adj','adf'] or [{3,5,7,6}]
    await page.locator("//button[text()='Add']").click();
    await page.waitForTimeout(2000);

})
test('custom dropdown no select tags', async ({ page }) => {
    await page.goto('https://www.amazon.in/s?k=shoes&crid=3W12KXPSRHTG&sprefix=%2Caps%2C528&ref=nb_sb_noss_2');
    await page.locator("#a-autoid-0-announce").click({ force: true });
    await page.locator('//a[@role="option"]').nth(0).waitFor();
    let options = await page.locator("//a[contains(@id,'s-result-sort-select')]").all();
    for (let opt of options) {
        let text = await opt.textContent();
        if (text.includes('Price: High to Low')) { //or we can pass partial text
            await Text.click();
        }
    }
    await page.waitForTimeout(2000);

})
test('next approach', async ({ page }) => {
    await page.goto('https://www.amazon.in/s?k=shoes&crid=3W12KXPSRHTG&sprefix=%2Caps%2C528&ref=nb_sb_noss_2');
    await page.locator("#a-autoid-0-announce").click({ force: true });
    await page.locator('//a[@role="option"]').first().waitFor();

    let text = 'Avg. Customer Review';
    await page.locator(`//a[@class='a-dropdown-link' and text()="${text}"]`).click();
    await page.waitForTimeout(3000);
})

test('autosuggestion, dyanmic dropdown', async ({ page }) => {
    await page.goto('https://www.amazon.in/');
    await page.locator('input#twotabsearchtextbox').fill('bandana');
    // await page.waitForTimeout(2000);//use waitForSelector(selector);
    await page.waitForSelector('div.s-suggestion-container').first();
    //locate all elements
    let allSuggestion = await page.locator('div.s-suggestion-container').all();
    for (let all of allSuggestion) {
        let text = all.textContent();
        if (text.includes('for')) {
            await text.click();
            break;
        }
    }
})
test('autosuggestion using keyboard actions', async ({ page }) => {
    await page.goto('https://www.amazon.in/');
    await page.locator('input#twotabsearchtextbox').fill('bandana');

    await page.waitForSelector('div.s-suggestion-container');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(2000);
})