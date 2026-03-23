import { test } from "@playwright/test";
import landingPage from "../ObjectRepositery/landingPage";
import signUp from "../ObjectRepositery/signUp.page";
import sigin from "../ObjectRepositery/sigin.page";
import home from "../ObjectRepositery/home.page";
import createTicket from "../ObjectRepositery/createTicket.page";
import testdata from "../testData/e2e1.json";


test("", async ({ page }) => {
  let ran= Math.floor(Math.random(10)+1);

    let url=testdata.url;
    let name=testdata.name;
    let email=testdata.email+ran+"@gmail.com";
    let password=testdata.pwd;
    let repassword=testdata.rePwd;
    let contactNo=testdata.cNo;
    let des=testdata.des;
    let subject=testdata.sub;


    page.on("dialog", async (dialog) => {
        console.log(dialog.message());
        await dialog.accept();

    })            //for all the alerts for one alert use page.once

    let landingPag = new landingPage(page);
    let signUpPage = new signUp(page);
    let signInPage = new sigin(page);
    let homePage = new home(page);
    let creatTicketPage = new createTicket(page);

    //launch url
    await page.goto(url);
    await landingPag.signUpLink.click();
    //pass name for name Tf
    await signUpPage.nameTf.fill(name);
    //email tf
    await signUpPage.emailTf.fill(email);
    //password tf
    await signUpPage.passwordTf.fill(password);
    //re-passwrod tf
    await signUpPage.repasswordTf.fill(repassword);
    //contact no Tf
    await signUpPage.contactnoTf.fill(contactNo);
    //gender radio button
    await signUpPage.maleRadio.click();
    //submit button
    await signUpPage.submitButton.click();
    //alert - get the message
    //emailTf
    await signInPage.emailTf.fill(email);
    //pwdTf
    await signInPage.pwdTf.fill(password);
    //click on login
    await signInPage.loginButton.click();
   //creat ticket -click
   await homePage.createTicketLink.click();
   //add subject to sub tf
   await creatTicketPage.subjectTf.fill(subject);
   //select an option from task type dropdown
   await creatTicketPage.ttDropdown.selectOptions({value:'ot1'});
   //priority dropdown
   await creatTicketPage.pDropdown.selectOptions({value:'important'});
   //des textf
   await creatTicketPage.descriptionTextArea.fill(des);
   //send button
   await creatTicketPage.sendButton.click();
   //alert --mess accept

   //click on view ticket
   await homePage.viewTicketLink.click();
    //take ss
    await page.screenshot({path:"tickets.png"})
})