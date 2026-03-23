import {test} from "@playwright/test";

//from scrach
test('fixtures',async({browser})=>{ 
   // await page.goto('https://www.amazon.in'); //page indicate new tab
   //browser telling identify/create a new tab
   let context=browser.newContext();
   let page=(await context).newPage(); //going to create from new tab.
})
test('fixtures',async({browserName,browser})=>{ 
     //going to provide brwser name which we are using.
   console.log(browserName);  //o/p 'chromium'

let context=browser.newContext();
let page=(await context).newPage(); 
})
