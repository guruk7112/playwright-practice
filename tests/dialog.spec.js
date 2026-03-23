import { test, expect } from "@playwright/test";

test('check if it is dismissed', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.getByRole('button', { name: 'Simple Alert' }).click();
    await page.getByRole('button', { name: 'Confirmation Alert' }).click();
    await expect(page.locator('#demo')).toContainText('Cancel!');
    await page.waitForTimeout(2000);
    await page.getByRole('button', { name: 'Prompt Alert' }).click();
    await expect(page.locator('#demo')).toContainText('cancelled');
    await page.waitForTimeout(2000);
})

test('dialog handling using page.on() event listener', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    await page.setViewportSize({ width: 1920, height: 1280 });

    page.on('dialog', async (dialog) => {
        if (dialog.type() == 'alert') {
            await dialog.dismiss();
            console.log(await dialog.message()); //o/p i am an alert box
        } else if (dialog.type() == 'confirm') {
            await dialog.accept();
        } else if (dialog.type() == 'prompt') {
            if (dialog.defaultValue() == 'tom') {
                console.log(await dialog.defaultValue());
            } else { dialog.accept('byss'); }
        }
    });
    await page.getByRole('button', { name: 'Simple Alert' }).click();
    await page.getByRole('button', { name: 'Confirmation Alert' }).click();
    await expect(page.locator('#demo')).toContainText('OK')

    await page.getByRole('button', { name: 'Prompt Alert' }).click();
    await expect(await page.locator('#demo').textContent()).toBe('Hello byss! How are you today?');
})

test.only('handling only one using page.once() event listener', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    await page.getByRole('button', { name: 'Simple Alert' }).click();
    await page.getByRole('button', { name: 'Confirmation Alert' }).click();
     page.once('dialog',(dialog)=>{
         dialog.accept('message');
     })
    await page.getByRole('button', { name: 'Prompt Alert' }).click();
    await page.getByRole('button', { name: 'Prompt Alert' }).click();

});
