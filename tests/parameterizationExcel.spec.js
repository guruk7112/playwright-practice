import { test, expect } from "@playwright/test";
import excel from "exceljs";
import path from "path";

import loginpage from "../Proc_Proc_ObjectRepositery/LoginPage";
import js from "../testData/Priv_config_data/dataDriven.json";

test.describe('login validation', async () => {
   let page;
   test.beforeAll('launch url', async ({ browser }) => {
      page = await browser.newPage();
      await page.goto('https://demo.procurehere.com/login');

   })
   test.fixme('read data from excel', async () => {
      let book = new excel.Workbook();
      await book.xlsx.readFile(path.join(__dirname, "../testData/excel.xlsx"));
      let sheet = await book.getWorksheet('buyer');
      let row = sheet.getRow(2);
      let username = await row.getCell(1).toString();
      let password = await row.getCell(2).toString();

      await page.goto('https://demo.procurehere.com/login');

      let login = new loginpage(page);
      await login.LoginToApp(username, password);

   })
   test.fixme('write data back to excel', async () => {
      let book = new excel.Workbook();
      await book.xlsx.readFile(path.join(__dirname, "../testData/excel.xlsx"));
      let sheet = await book.getWorksheet('supplier');

      if (!sheet) {
         sheet = book.addWorksheet('supplier');
      }
      sheet.getRow(1).getCell(1).value = "username";
      sheet.getRow(1).getCell(2).value = "password";
      sheet.getRow(2).getCell(1).value = "INTELCORE7@YOPMAIL.COM";
      sheet.getRow(2).getCell(2).value = "Orange@123";


      await book.xlsx.writeFile(path.join(__dirname, "../testData/excel.xlsx"));

   })
   for (let log of js.login) {
      test(`login page validation ${log.username} and ${log.type}`, async () => {

         await page.goto(js.url);

         let login = new loginpage(page);
         await login.LoginToApp(log.username, log.password);

         if (log.type === "pass") {
            await page.locator("//div[text()='WELCOME TO PROCUREHERE']").waitFor({ state: "visible" })
            await expect(await page.locator("//div[text()='WELCOME TO PROCUREHERE']")).toBeVisible();
         } else if (log.type === "clear") {
            await expect(await page.locator("//div/strong[text()='Error!']")).toBeVisible();
         }
         }); }  });