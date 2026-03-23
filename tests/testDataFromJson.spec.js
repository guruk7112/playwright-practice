import { test, expect } from "@playwright/test";
import data from "../testData/datax.json";

test.describe('grouping test', async(params)=>{   //groups the test blocks
test("using valid data", async ({ page }) => {
    for (const val of data.valid) {
        await page.goto(data.url);
        await page.locator("input#username").fill(data.username);
        await page.locator('input#password').fill(data.password);
        await page.getByRole("button", { name: "Submit" }).click();

        const title = await page.getByTitle();

        const boo = (title === "Logged In Successfully | Practice Test Automation") ? true : false;
        expect(boo).toBeTruthy;
    }
    for (const inv of data.invalid) {
        await page.goto(data.url);
        await page.locator("input#username").fill(data.username);
        await page.locator('input#password').fill(data.password);
        await page.getByRole("button", { name: "Submit" }).click();

        const title = await page.getByTitle();

        const boo = (title === "Logged In Successfully | Practice Test Automation") ? true : false;
        expect(boo).toBeFalsy();
    }
})
test.only('value passed to the key', async ({ page }) => {
    for (let key in data) {
        console.log(key);  //o/p valid \n invalid 
        for (let d of data[key]) {                   //iterate over the array
            await page.goto(d.url);
            await page.locator("input#username").fill(d.username);
            await page.locator('input#password').fill(d.password);
            await page.getByRole("button", { name: "Submit" }).click();

            const title=await page.title();
       if(title==='Logged In Successfully | Practice Test Automation'){
        console.log('valid data');
       }else{
        console.log('invalid data');
       }
        }
    }

})

})