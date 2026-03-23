import{test} from "@playwright/test";

// test('notification',async({browser})=>{
//    let context= await browser.newContext();
//    let page=await context.newPage();

//    await page.goto('https://demoapps.qspiders.com/ui/browserNot?sublist=0');
//    await page.locator('#browNotButton').click();

//    //validation of permission status
//   let result= await page.evaluate(()=>{
//       return Notification.requestPermission();
//    })
//    console.log(`permissions : ${result}`); //0/p denied
// })
test('notification',async({browser})=>{
    //telling to give permissions for notification
   let context= await browser.newContext({permissions:['notifications','microphone','geolocation','camera']});
   let page=await context.newPage();

   await page.goto('https://demoapps.qspiders.com/ui/browserNot?sublist=0');
   await page.locator('#browNotButton').click();

   //validation of permission status
  let result= await page.evaluate(()=>{
      return Notification.requestPermission();
   })
   console.log(`permissions : ${result}`); //0/p granted
   //revoke all permissions---
   await context.clearPermissions();
})