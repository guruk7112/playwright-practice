import { test, expect } from '@playwright/test';
import LoginPage from '../PrivPages/LoginPage';
import DashboardPage from '../PrivPages/DashboardPage';
import fs from 'fs';

const jsonPath = "testData/procLogin.js"
const read = fs.readFileSync(jsonPath, 'utf-8');
const loginData = JSON.parse(read);

let page;

test.beforeAll('login To Application', async ({ browser }) => {
    page = browser.newPage();

    await page.goto(loginData.url);

    const login = new LoginPage(page);
    await login.loginToApp(loginData.username, loginData.password);
})

test('verifyLogin', async () => {
    
})