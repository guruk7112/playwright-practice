import { test, expect } from "@playwright/test";
import fs from "fs";
//read the json file
let datafile = fs.readFileSync("C:/PlaywrightAutomation/testData/singleSetData.json");
//parse to javscript object
let data = JSON.parse(datafile);

test('get the data from json', async ({ page }) => {
    ;
    await page.goto(data.url);
    await page.locator("#username").fill(data.username);
    await page.locator("#password").fill(data.password);
    await page.getByRole("button", { name: "Submit" }).click();

    let title = await page.title();
    await expect(page).toHaveTitle('Logged In Successfully | Practice Test Automation');
});

test.only("multiple set of data", async ({ page }) => { //each array having an object 
    // data.foreach(d =>{  //so we are using foreach 
    //     let url=d.url;
    //     let un=d.username;
    //     let pwd=d.password;  
    // })

    for (const testdata of data) {
        let url = testdata.url;
        let un = testdata.username;
        let pwd = testdata.password;

        await page.goto(url);
        await page.locator('#username').fill(un);
        await page.locator('#password').fill(pwd);
        await page.getByRole('button', { name: "Submit" }).click();

        let title = await page.title();
        if (title === 'Logged In Successfully | Practice Test Automation') {
            console.log('valid data');
        } else {
            console.log('invalid data');
        }   //o/p invalid data \n invalid data \n valid data
    }
})
