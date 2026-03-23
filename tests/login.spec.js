import {test} from "@playwright/test";
import loginPage from "../ObjectRepositery/LoginPage";
import logindata from "../testData/logindata.json";

test("",async({page})=>{
    let login = new loginPage(page);
    let url=logindata.url;
    let usn=logindata.usn;
    let pwd=logindata.pwd;
    //launch url
await page.goto(url);
await login.usernameTextField.fill(usn)
await login.passwordTextField.fill(pwd);
await login.submitButton.click();

await page.waitForTimeout(4000);
})