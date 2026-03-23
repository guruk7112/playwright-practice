import {test, expect} from '@playwright/test';
import fs from 'fs';
import {parse} from 'csv-parse/sync';

//reading data from csv
 const csvPath="testData/data.csv";
 const fileContent= fs.readFileSync(csvPath,'utf-8'); //entire csv file content
 const records=parse(fileContent,{columns:true,
                        skip_empty_lines:true}) //to get the records we need to make true each record


test.describe('Login data driven test', () => {

 for (const data of records) {

    test(`login test for ${data.email} and ${data.password}`, async ({ page }) => {

      await page.goto('https://demowebshop.tricentis.com/login');

      await page.locator('#Email').fill(data.email);
      await page.locator('#Password').fill(data.password);
      await page.locator('input[value="Log in"]').click();

      if (data.validity.toLowerCase() === 'valid') {

        const logoutLink = page.locator("//a[text()='Log out']");
        await expect(logoutLink).toBeVisible({ timeout: 4000 });

      } else {

        const errorMessage = page.locator('.validation-summary-errors');
        await expect(errorMessage).toBeVisible({ timeout: 3000 });

        await expect(page).toHaveURL('https://demowebshop.tricentis.com/login');
      }
    });
  }
})
 
