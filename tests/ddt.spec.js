import {test} from "@playwright/test";
import excel from 'exceljs';
import path from 'path';


test('read single data', async({page})=>{
    //we need to creat workbook
   let book= new excel.Workbook()
   await book.xlsx.readFile(path.join(__dirname,"../testData/excel.xlsx"));
   let sheet=await book.getWorksheet('Sheet1');
  let data = await sheet.getRow(1).getCell(1).toString();
  console.log(data);
  console.log(sheet.rowCount);
  console.log(sheet.columnCount);
  sheet.addRow(["john",34,"lin"]);

   await book.xlsx.readFile(path.join(__dirname,"../testData/excel.xlsx"));
 

})

