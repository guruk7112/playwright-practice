import {test, expect} from "@playwright/test";
import TestPag  from "../PrivPages/TestPage";

test('uploadFiles',async({page})=>{
  await  page.goto('https://testautomationpractice.blogspot.com/');
  
   const auto=new TestPag(page);

   await page.setInputFiles(auto.uploadSingleFile,'testData/data.csv');

})