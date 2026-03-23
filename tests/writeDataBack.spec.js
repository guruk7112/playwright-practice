import { test } from "@playwright/test";
import excel from "exceljs";
import path from "path";



// test('write data', async ({ page }) => {
//     let book = new excel.Workbook();
//     book.xlsx.readFile(path.join(__dirname, "../testData/excel.xlsx"));
//     let sheet = book.getWorksheet('Sheet5'); //get worksheet witch is mathcing //fetch the existing workbook.
//     if (!sheet) { //if sheet is not there create new sheet
//         sheet = book.addWorksheet('Sheet5');//if sheet is not present add worksheet. //create new worksheet

//     }
//     sheet.getRow(1).getCell(1).value = 'hello';   //assiging the value to the cell //it is going to override if existing value is existing(add new value)
//     await book.xlsx.writeFile(path.join(__dirname, "../testData/excel.xlsx")); //to make the workbook updated with the value we need to use this

// })

test.only('write data from amazon', async ({ page }) => {
    let book = new excel.Workbook();
    book.xlsx.readFile(path.join(__dirname, "../testData/excel.xlsx"));
    let sheet = book.getWorksheet('Sheet6'); //get worksheet witch is mathcing //fetch the existing workbook.
    if (!sheet) { //if sheet is not there create new sheet
        sheet = book.addWorksheet('Sheet6');//if sheet is not present add worksheet. //create new worksheet

    }
    await page.goto("https://www.amazon.in/");
    await page.locator('input#twotabsearchtextbox').fill('Shoes');
    await page.locator('#sac-autocomplete-results-container>div>div>div').first().waitFor();
    let allopt = await page.locator('#sac-autocomplete-results-container>div>div>div').allTextContents();

    for(let text of allopt){
     let i=allopt.indexOf(text); //value increase so index increse
        sheet.getRow(i+1).getCell(1).value=text; //getCell() get array 0 and +1 to increase the cell value.
    }

    await book.xlsx.writeFile(path.join(__dirname, "../testData/excel.xlsx")); //to make the workbook updated with the value we need to use this

})





