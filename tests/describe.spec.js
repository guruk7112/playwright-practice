import {test} from "@playwright/test";
import fs from "fs";

let dataFile=fs.readFileSync("C:/PlaywrightAutomation/testData/singleSetData.json");
let data=JSON.parse(dataFile);

test.describe('grouping test', async(params)=>{
let url=data.url;
let un=data.username;
let pwd=data.password;  //using outside the test block

test("",async({page})=>{
        await page.goto(url);
    await page.locator("#username").fill(un);
    await page.locator("#password").fill(pwd);
    await page.getByRole("button", { name: "Submit" }).click();

    let title=await page.title();
    if(title==="Logged In Successfully | Practice Test Automation"){ console.log('valid datta')}
    else{ console.log('invalid data')}
})

test("",async({page})=>{
        await page.goto(url);
    await page.locator("#username").fill(un);
    await page.locator("#password").fill(pwd);
    await page.getByRole("button", { name: "Submit" }).click();

        let title=await page.title();
    if(title==="Logged In Successfully | Practice Test Automation"){ console.log('valid datta')}
    else{ console.log('invalid data')}
})
})

