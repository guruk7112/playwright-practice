import {test, expect, chromium} from "@playwright/test";

test.beforeEach('precondition individual tests', async({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui?scenario=1');
   

    await page.locator('#name').fill('username');
    expect(await page.locator('#name')).toHaveAttribute('placeholder',"Enter your name");

})

test('qspiders input field', {tag:'@inputField'},async({page})=>{

    await page.locator("//section[.='Button']").click();

   const yes= await page.locator('#btn');
   await yes.click();
   expect(await page.locator("//span[contains(text(),'You selected')]")).toBeVisible();
   await page.locator('#btn_two').click({button:'right'});
   await page.dblclick('#btn');
   await page.locator('#btn_two').isEnabled();
  // expect(await page.locator('btn')).toBeDisabled();

})
test('links',{tag:"@link"},async({page})=>{
await page.locator('//section[.="Link"]').click();
  const links= await page.locator('a').allTextContents();

  console.log(links);
  
 console.log(await page.locator('a').count());

const locat= await page.$$('a');
for(const loc of locat){
  console.log(await loc.getAttribute('href'));
  console.log(await loc.getAttribute('title'));
}
})
test('checkbox',{tag:'@checkbox'},async({page})=>{
    
    await page.locator('//section[.="Check Box"]').click();
    const ch=await page.locator('#domain_a');
    await ch.check();
    expect(await ch.isChecked()).toBeTruthy();

   await ch.uncheck();
    expect(await ch.isChecked()).toBeFalsy();
    //or expect(await ch.isChecked()).not.toBeChecked();

    const checkboxes=await page.locator('input[type="checkbox"]').all();
   console.log(await checkboxes.length);
    for(const check of checkboxes){
     await  check.check();
    }

    await page.locator("//a[.='Disabled']").click();

    await page.waitForTimeout(4000);
})
test('radio buttons',{tag:'@radioButton'},async({page})=>{

   await page.click("//section[.='Radio Button']")

   await page.check('#attended_a');
   expect(await page.locator('#attended_a').isChecked()).toBeTruthy();

   await page.click('#attended_a');//radio buttons cannot be uncheked throwes error message
   //expect(await page.locator('#attended_a')).not.toBeChecked();

   const wallet=await page.locator('//span[text()="Wallet"]/preceding-sibling::input');
   await wallet.click();
   expect(wallet).toBeChecked();
const radios = await page.$$("input[type='radio']");
const notSelected = [];

for (const radio of radios) {
  if (!(await radio.isChecked())) {
    notSelected.push(radio);
  }
}

notSelected.forEach(ra => console.log(ra.getProperties));

await page.locator("//a[.='Disabled']").click();

const radio=await page.$$('input[type="radio"]');
  console.log(radio);
  })

test('images',{tag:'@image @images'}, async({page})=>{

  await page.locator("//section[.='Image']").click();

 const img= await page.getByAltText('order placed').boundingBox();
 console.log(img.height,img.width);


})
test('Toggle',{tag:'@toggle @toggle'},async({page})=>{
  await page.locator("//section[.='Toggle']").click();

 const toggle= await page.$$("//h1[.='Optional Fields']/parent::div/descendant::article/labe")

 for(const tog of toggle){
  await tog.click();
 }

 await page.waitForTimeout(5000);
})
test('Slider',{tag:'@slider @slide'},async({page})=>{
  await page.click("//section[text()='Slider']");

 const slide= await page.locator('input[type="range"]');

const box = await slide.boundingBox();

await page.mouse.move(box.x, box.y + box.height / 2);
await page.mouse.down();

// move slider to the right (e.g., 70%)
await page.mouse.move(box.x + box.width * 0.7, box.y + box.height / 2);

await page.mouse.up();

await page.waitForTimeout(5000);
})

test('dropdown',{tag:'@dropdow @drop'},async({page})=>{

await page.click("//section[text()='Dropdown']");
const select=await page.locator("#country_code");
await select.selectOption({value:'+14'});

await page.click("//a[text()='Multi Select']");

  const multiSelect=  await page.locator('#select-multiple-native');
await multiSelect.selectOption([{value:"Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops"},{value:"Silicon Power 256GB SSD 3D NAND A55 SLC Cache Performance Boost SATA III 2.5"},{value:"DANVOUY Womens T Shirt Casual Cotton Short"}]);
                             //([{index:0},{index:1}])

await page.waitForTimeout(4000);

})
test('webTable',{tag:'@webTable @table'},async({page})=>{

  await page.locator("//section[text()='Web Table']").click();

  const columns=await page.locator('table thead tr th').all();
  
  for(const column of columns){

  const rating= page.locator(`//th[text()="${await column.textContent()}"]/following-sibling::td[1]`);
  
 console.log(rating.textContent());

}
});

test('dynamic web table', async({page})=>{

  await page.locator("//section[text()='Web Table']").click();

//   await page.locator("//a[text()='Dynamic Web Table']").click();

//  const colum = await page.locator('//table/tbody/tr/th').allTextContents();
 
//  for(const col of colum){
//   const records=await page.locator(`//table/tbody/tr/th[text()="${col}"]/following-sibling::td[4]`);
//      console.log(await records.textContent());
//      }

})
test('javascript popup', async({page})=>{
  await page.click("//section[text()='Popups']");
  await page.click("//section[text()='Javascript']");
  await page.locator('//input[@type="checkbox"]').first().check();


page.on('message', async dialog=>{
  expect(dialog.type()).toContain('confirm');
  expect(dialog.message()).toContain('Are you sure you want to delete?');
  await dialog.accept(); 
})
  await page.locator('#deleteButton').click({clickCount:2});

  await page.waitForTimeout(5000);
})
test.only('scroll',async()=>{
          const browser=await chromium.launch();
          const context= await browser.newContext();
          const page=await context.newPage();

         await  page.goto('https://demoapps.qspiders.com/ui/scroll?scenario=1');
                    
         const pagePromise= await page.waitForEvent('page');
        await page.click("//a[text()='Open In New Tab']");
  
           const pagea=await pagePromise;
 
          await pagea.waitForTimeout(5000);

          await page.setViewportSize({width:1920,height:1080})
        const size=  page.viewportSize();
        console.log(size);

       const cookies= await context.cookies();
       
})





 