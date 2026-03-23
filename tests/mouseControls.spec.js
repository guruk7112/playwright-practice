import {test} from "@playwright/test";

test('basic mouse actions',async({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui/button?sublist=0');
    await page.locator('button#btn').click(); //by default left click
    //right click
   await page.locator("//a[text()='Right Click']").click({modifiers:['Control']});
    await page.locator('button#btn_a').click({button:'right'});

    await page.waitForTimeout(3000);

    //dbclick
   await page.locator("//a[text()='Double Click']").click();
await page.locator('//button[@id="btn_a"]').dblclick(); //or
await page.locator('//button[@id="btn_a"]').click({clickCount:2})
    await page.waitForTimeout(2000);
    //down and up
    await page.goto('https://demoapps.qspiders.com/ui/clickHold?sublist=0');
    await page.locator('#circle').hover()
    await page.mouse.down(); //only using mouse we can call down 
    await page.waitForTimeout(3000);
    await page.mouse.up() //only using mouse we can call up

})

test('disable or hidden buttons',async({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui/button/buttonDisabled?sublist=4');

    //force click on element
    await page.locator('input#submit').click({force:true})

   //to click on disabled element
   await page.locator('input#submit').dispatchEvent('click');
    await page.waitForTimeout(2000);

    //MOUSE HOVER
    await page.goto('https://demoapps.qspiders.com/ui/mouseHover?sublist=0&scenario=1');
    await page.locator('//img[@class="w-5 h-5 mt-5 ml-3 cursor-pointer "]').hover();
    await page.waitForTimeout(2000);
    await page.mouse.move(200,400,) ;//by using mouse we can use move method for element not possible
    await page.waitForTimeout(2000);
})
test('scrolling an element',async({page})=>{
    // await page.goto('https://demoapps.qspiders.com/ui/scroll/newTabVertical');
    // await page.waitForTimeout(3000);
    // await page.mouse.wheel(0,1000) //only using mouse we can use wheel not for element
    // await page.waitForTimeout(2000);
    // await page.mouse.wheel(0,-1000);
    // await page.waitForTimeout(2000);
    // await page.mouse.wheel(-1000,0);
    // await page.waitForTimeout(2000);
    // await page.mouse.wheel(0,-1000);

    //scroll to an element
    await page.goto('https://demoapps.qspiders.com/ui/scroll/newTabVertical');
    await page.waitForTimeout(2000);
    await page.locator('//input[@type="checkbox"]').scrollIntoViewIfNeeded();
    await page.waitForTimeout(2000);


})
//test('drag and drop', async({page})=>{
    // await page.goto('https://demoapps.qspiders.com/ui/dragDrop?sublist=0')
    // await page.locator("//div[text()='Drag Me']").hover();
    // await page.waitForTimeout(2000);
    // await page.mouse.down();
    // await page.mouse.move(300,500);
    // await page.waitForTimeout(2000);
    // await page.mouse.up();

    //drag and drop an element
    // await page.goto('https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2');
    // await page.locator("//div[text()='Laptop Charger']").hover();
    // await page.mouse.down();
    // await page.locator("//div[text()='Mobile Accessories']/parent::div").hover();
    // await page.mouse.up();
    // await page.waitForTimeout(2000);

    //drag and drop using element location
//     await page.goto('https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2');
//     await page.locator("//div[text()='Mobile Cover']").hover();
//     await page.mouse.down();
//     await page.waitForTimeout(2000);
//     //boundingbox return object of delta X delta y width and height
//   let box = await page.locator("//div[text()='Mobile Accessories']/parent::div").boundingBox();
//     console.log(box); //o/p   { x: 653.75, y: 121.51666259765625, width: 360, height: 200 }
//   await page.mouse.move(box.x,box.y); //using dot notation from box object
//   await page.mouse.up();
//   await page.waitForTimeout(2000);

//using drag to method 
test.only('using dragTo method',async({page})=>{
 await page.goto('https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2');
     let source=page.locator("//div[text()='Mobile Cover']");
     let target=page.locator("//div[text()='Mobile Accessories']/parent::div");
     await source.dragTo(target); 
     await page.waitForTimeout(2000);
     await page.key
})
   

