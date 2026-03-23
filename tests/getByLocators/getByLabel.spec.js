import {test} from "@playwright/test";

test("get by methods", async({page})=>{
    await page.goto('');
    await page.getByLabel('labelText',{exact:false}); //we can also pass partial text using exact false
    await page.getByRole('');
    await page.getByText('text');
    await page.getByTestId('');
    await page.getByLabel('');
    await page.getByPlaceholder('');
    await page.getByAltText('');
})
