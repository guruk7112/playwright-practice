import { test } from "@playwright/test";

test('wait until condition', async ({ page }) => {
  await page.goto('https://www.amazon.in/');
  await page.locator('input#twotabsearchtextbox').fill('shoes');;
  //wait till it has text /visible text.
  let ar = await page.locator('//div[@role="row"]', { hasText: " for men formal" }).allTextContents();
  console.log(ar);
})//or
test('wait untisl condition', async ({ page }) => {
  await page.goto('https://www.amazon.in/');
  await page.locator('input#twotabsearchtextbox').fill('shoes');
  await page.locator('//div[@role="row"]', { hasText: " for men formal" }).waitFor({ timeout: 5000 });
  let ar = await page.locator('//div[@role="row"]').allTextContents();
  console.log(ar);
})
test('wait isl condition', async ({ page }) => {
  await page.goto('https://www.amazon.in/');
  await page.waitForSelector('input#twotabsearchtextbox', { state: "" });
  await page.locator('//div[@role="row"]', { hasText: " for men formal" });
  let ar = await page.locator('//div[@role="row"]').allTextContents();
  console.log(ar);
})
test('wait for load state', async ({ page }) => {
  await page.goto('https://www.amazon.in/');

  await page.click('#nav-cart-text-container'); //click triger navigation
  await page.waitForLoadState('load')//wait till all elements are loaded
  await page.waitForLoadState('domcontentloaded')//wait untile all html element is loaded in dom
  await page.waitForLoadState('networkidle', { timeout: 3000 })//wait for network to be stable for 500ms
  //or we can specify the timeout
})
test('waitForEvent', async ({ page }) => {
  await page.goto('https://demoapps.qspiders.com/ui/download?sublist=0');
  await page.fill('#writeArea', 'downlaind file');
  let [downloadfile] = await Promise.all([
    page.waitForEvent('download')])
  page.click('#downloadButton'),
    console.log(await downloadfile.path());
  //o/p C:\Users\Gurup\AppData\Local\Temp\playwright-artifacts-0AS8YB\06f5151c-3bb0-4676-9ebc-b33675600778
})
test.only('custom waits',async({page})=>{
  await page.goto('https://www.amazon.in/');
  await page.waitForFunction(()=>{return document.readyState==='complete'})//complete, interactive,loading
  //complete page to be loaded = 'complete
   await page.locator('input#twotabsearchtextbox').fill('hp laptop');

  // await page.waitForFunction(()=>
  //   {let eles=document.querySelectorAll("div[role='row']"); return eles.length>0; 
  // }) //for single element use querySelector
  // let autosuggestions=await page.locator('//div[@role="row"]').allTextContents();
  // console.log(autosuggestions);
})

