import {test} from "@playwright/test";
import excel from "exceljs";   //import packeages from exceljs
import path from "path";

test('read single data', async({page})=>{
let book=  new excel.Workbook(); //to get the excel file we need to create a workbook
    await book.xlsx.readFile(path.join(__dirname,"../testData/excel.xlsx"));  //workbook file to read using directry, becouse we are using directory path we need to treverse .
       let sheet=await book.getWorksheet('Sheet1')    //helps to the the worksheet by passing the sheet name
     let data=await sheet.getRow(1).getCell(1).value //or toString()        //get the row or cell from the sheet, it returns the exceljs value     
     console.log(data);                           
})
test('read multiple excel data', async({page})=>{
        let book=   new excel.Workbook();      
       await book.xlsx.readFile(path.join(__dirname,"../testData/excel.xlsx"))  //workbook where xlsx extenstion read data
       let sheet=book.getWorksheet('Sheet2');
       
       for(let row=1;row<=sheet.actualRowCount;row++){ //actual rowcount to get the total count.//iteration over row //A count of the number of rows that have values. If a mid-document row is empty, it will not be included in the count.
             for(let c=1;c<=sheet.actualColumnCount;c++){ //actual column count //iteration over the column //A count of the number of columns that have values.
                  let data=   sheet.getRow(row).getCell(c).toString(); //if no value in cell return error //test has unknown parameter pages
                  console.log(data); //o/p vertically a1 A2 A3 B1 B2 B3 C1 C2 C3
             }
       }
})
test('read multiple data column wise', async({page})=>{
        let book=   new excel.Workbook();      
       await book.xlsx.readFile(path.join(__dirname,"../testData/excel.xlsx"))  //workbook where xlsx extenstion read data
       let sheet=book.getWorksheet('Sheet2');
       
       for(let c=1;c<=sheet.actualColumnCount;c++){       //actual  count //iteration over the column //A count of the number of columns that have values.
             for(let row=1;row<=sheet.actualRowCount;row++){   //actual rowcount to get the total count.//iteration over row //A count of the number of rows that have values. If a mid-document row is empty, it will not be included in the count.
                  let data=   sheet.getRow(row).getCell(c).toString(); //if no value in cell return error //test has unknown parameter pages
                  console.log(data); //o/p vertically a1 B1 C1 A2 B2 C2 A3 B3 C3
             }
       }
})

test.only('pass test data to the app',async ({page})=>{
    let book=new excel.Workbook();
        await book.xlsx.readFile(path.join(__dirname,"../testData/excel.xlsx"))// specifing which workbook it is
   let sheet= book.getWorksheet('Sheet2');
let alldata=[];

   for(let r=1;r<=sheet.actualRowCount;r++){
        let row=sheet.getRow(r);
       let url= row.getCell(1).toString();
       let un= row.getCell(2).toString();
       let pwd=row.getCell(3).toString();
       alldata.push({url:url,un:un,pwd:pwd});
   }
   console.log(alldata);
 /* o/p
 [
  {
    url: 'http://49.249.28.218:8081/TestServer/Build/Small_CRM/',
    un: 'admin',
    pwd: 'admin'
  }
]*/
  //iterate over the array
  for(let data of alldata){
    await page.goto(data.url);
    await page.waitForTimeout(3000);
  

  await page.getByRole("link",{name:"CRM"}).click();
  let p2= page.waitForEvent('popup') //no await becouse this line will not let next line executes until it fully resolved. so execute asynchronously. by default 30 seconds so other will executes then click on an element
   await page.getByRole("link",{name:"Small CRM"}).click() //trigger event before clicking on the element
  //to guarantee it is fully loaded or not so we store in variable //to make sure it is fully resolved
  let page2=await p2;
  await page2.getByRole("link",{name:"Admin"}).click();
  await page2.locator('#txtusername').fill(data.un);
  await page2.locator('#txtpassword').fill(data.pwd);
 await page2.getByRole("button",{name:"login"}).click();
  await page.waitForTimeout(4000);

  }   //execute 2 sets
})
