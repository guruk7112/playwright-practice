import {test,expect} from "@playwright/test";

test('frames',async({page})=>{
    await page.goto('https://ui.vision/demo/webtest/frames/');
    //to print total frames in a page
   let frames= await page.frames(); //return in array

   for(let frame of frames){
console.log( await frame.title());


/*--------AP1=========
frame name and url
*/
let frame1=await page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1.html"});// or name we can use
await frame1.locator('//input[@name="mytext1"]').fill('pavana');
await expect(await frame1.locator('//input[@name="mytext1"]').inputValue()).toContain('pavana');

//--------Ap2 ----------using frameLocator------------
let frame2=await page.frameLocator('//frame[@src="frame_2.html"]').locator('//input[@name="mytext2"]');
await frame2.fill('dkfjsl');

//--=AP3-------
let frameTwo=await page.locator('//frame[@src="frame_2.html"]').contentFrame();
frameTwo.locator('//input[@name="mytext2"]').fill('contentFrame()');


let frame3=await page.frame({url:'https://docs.google.com/forms/d/1yfUq-GO9BEssafd6TvHhf0D6QLDVG3q5InwNE2FFFFQ/viewform?embedded=true'});
let button=await frame3.frameLocator('//iframe').locator("//div[@class='ulDsOb' and .='I am a human']");4
await button.click();
   }
})