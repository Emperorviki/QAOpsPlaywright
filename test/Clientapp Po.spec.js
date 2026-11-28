import {test,expect}from '@playwright/test';
import { LoginPage } from '../PageObjects/LoginPage';




// test('client App test',async({page})=>{



//     const products =page.locator(".card-body");
//    const ProductName="ZARA COAT 3";
//     await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
//     await page.locator("#userEmail").fill("anishka@gmail.com");
//     await page.locator("[type='password']").fill("Iamking@000");
//    await page.locator("#login").click();
//    await page.waitForLoadState('networkidle');
//    await page.locator(".card-body").first().waitFor();
//    const titles=await page.locator(".card-body b").allTextContents();
//    console.log(titles);
//    const count=await products.count();
//    console.log(count);

//     const product = products.filter({
//         has: page.locator("b").getByText(ProductName)
//     });

//     await product.locator("text=Add To Cart").click();
//     await page.pause();



// });

test.only ('client duplicate ', async({page})=>{
         const products =page.locator(".card-body");
   const ProductName="ZARA COAT 3";
    const loginpage=new LoginPage(page);
    await loginpage.goTo();
    await loginpage.validLogin('anishka@gmail.com','Iamking@000');
  
   await page.locator(".card-body").first().waitFor();
   const titles=await page.locator(".card-body b").allTextContents();
   console.log(titles);
   const count=await products.count();
   console.log(count);

   for(let i=0;i<count;i++){
if(await products.nth(i).locator("b").textContent()=== ProductName)
    {
  await products.nth(i).locator("text= Add To Cart").click();
    break;
}
   }
   await page.locator("[routerlink*='cart']").click();
   await page.locator("div li").first().waitFor();
   const bool=await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
   expect(bool).toBeTruthy();
    // await page.pause();

    });