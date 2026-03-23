import {test, expect} from '@playwright/test';
import fs from 'fs';
import * as xlsx from 'xlsx';

const excelPath="testData/data.xlsx";
    const workbook=xlsx.readFile(excelPath);
   const sheetName= workbook.SheetNames[0];
   const worksheet= workbook.Sheets[sheetName];

   //convert worksheet into json
  const loginData= xlsx.utils.sheet_to_json(worksheet);//any[] type means array it is in array
  console.log(loginData);

test.describe('Login data driven test', () => {

  for (const {email, password, validity} of loginData) {

    test(`login test for ${email} and ${password}`, async ({ page }) => {

      await page.goto('https://demowebshop.tricentis.com/login');

      await page.locator('#Email').fill(email);
      await page.locator('#Password').fill(password);
      await page.locator('input[value="Log in"]').click();

      if (validity.toLowerCase() === 'valid') {

        const logoutLink = page.locator("//a[text()='Log out']");
        await expect(logoutLink).toBeVisible({ timeout: 4000 });

      } else {

        const errorMessage = page.locator('.validation-summary-errors');
        await expect(errorMessage).toBeVisible({ timeout: 3000 });

        await expect(page).toHaveURL('https://demowebshop.tricentis.com/login');
      }
    });}})
 
