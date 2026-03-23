import { test } from "@playwright/test";
import path from 'path';
import fs from 'fs';

test('upload file', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.locator('#singleFileInput').setInputFiles('C:/PlaywrightAutomation/playwright.config.js')
    await page.getByRole('button', { name: 'Upload Single File' }).click();

    await page.locator('#multipleFilesInput').setInputFiles(['C:/PlaywrightAutomation/.gitignore', 'C:/PlaywrightAutomation/tests/uploadDownloadFile.spec.js', 'C:/PlaywrightAutomation/package-lock.json'
    ])
    await page.getByRole('button', { name: 'Upload Multiple Files' }).click();
    await page.waitForTimeout(4000);

})
test('upload file _dir path', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    console.log(__dirname); //o/p C:\PlaywrightAutomation\tests
    await page.locator('#singleFileInput').setInputFiles(path.join(__dirname, '../testData/data.csv'))
    // await page.getByRole('button',{name:'Upload Single File'}).click();

    // await page.locator('#multipleFilesInput').setInputFiles(['C:/PlaywrightAutomation/.gitignore','C:/PlaywrightAutomation/tests/uploadDownloadFile.spec.js','C:/PlaywrightAutomation/package-lock.json'
    // ])
    // await page.getByRole('button',{name:'Upload Multiple Files'}).click();
    await page.waitForTimeout(4000);

})
test('upload file remove', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.locator('#singleFileInput').setInputFiles('C:/PlaywrightAutomation/playwright.config.js');
    await page.locator('#singleFileInput').setInputFiles([]);
    await page.getByRole('button', { name: 'Upload Single File' }).click();

    await page.locator('#multipleFilesInput').setInputFiles(['C:/PlaywrightAutomation/.gitignore', 'C:/PlaywrightAutomation/tests/uploadDownloadFile.spec.js', 'C:/PlaywrightAutomation/package-lock.json'
    ])
    await page.locator('#multipleFilesInput').setInputFiles([]);
    await page.getByRole('button', { name: 'Upload Multiple Files' }).click();
    await page.waitForTimeout(4000);
})
test.only('download FIle', async ({ page }) => {
    await page.goto('https://demoapps.qspiders.com/ui/download?sublist=0');
    await page.getByRole('textbox', { name: 'Enter text here' }).fill('hello, i am downloading file');
    await page.locator('#fileName').fill('newfile.text');
    // let [downloadfile] = await Promise.all([
    //     page.waitForEvent('download'),
    //             page.locator('#downloadButton').click()
    // ]);
    let download = await page.waitForEvent('download');
    //it is going to wait for download //does not pause or stop the execution.

    await page.getByRole('button', {name: 'Download'}).click();
    let downloadFile = await download;//it is make sure that fully resolved and store in a variable.

    let downloadFolder = "C:/PlaywrightAutomation/tests/downloadedFile";
    let fileName = downloadFile.suggestedFilename();
    await downloadFile.saveAs(path.join(downloadFolder, fileName));

    let fullpath=path.joing(downloadFolder,fileName); //full path
    await page.waitForTimeout(2000);


    //verify is saved
    if(fs.existsSync(fullpath)){
          console.log(`file exists : ${fullpath}`);
    }else{
        console.error(`no such file exists: ${fullpath}`);
    }
})