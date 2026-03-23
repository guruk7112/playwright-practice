import {test, expect} from "@playwright/test";
import fs from 'fs';
import {LoginPage} from '../PrivPages/LoginPage';
import { DashboardPage } from "../PrivPages/DashboardPage";
const testData=JSON.parse(JSON.stringify(require('../testData/login.json')));



test('navigate to rfq event',async({page})=>{
 await page.goto(testData.uatUrl);

      const login=new LoginPage(page);
      await login.loginToApp(testData.buyer.username,testData.buyer.password);

      
      
      const dash=  new DashboardPage(page);
      dash.startRfqEvent();
 
      
})

