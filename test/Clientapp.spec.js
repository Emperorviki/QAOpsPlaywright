const {test,expect}=require('@playwright/test');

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
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("anishka@gmail.com");
    await page.locator("[type='password']").fill("Iamking@000");
   await page.locator("#login").click();
   await page.waitForLoadState('networkidle');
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

   await page.locator("//div/ul/li/button").click();
   await page.locator("//select[@class='input ddl']").first().selectOption("07");
   await page.locator("//select[@class='input ddl']").last().selectOption("25");
await page.locator("//input[@class='input txt']").first().fill("967");
await page.locator("//input[@class='input txt']").last().fill("Rahul");

await page.locator("//input[@placeholder='Select Country']").pressSequentially("ind");
await page.locator("section.ta-results button span").nth(1).click();
await page.locator("[class='btnn action__submit ng-star-inserted']").click();
const orderId=await page.locator("label.ng-star-inserted").textContent();
console.log(orderId);
await page.locator("//button[@routerlink='/dashboard/myorders']").click();
await page.locator("tbody").waitFor();
const rowCount= await page.locator("tbody tr");

for(let i=0;i< await rowCount.count();i++){

  const rowId=await rowCount.nth(i).locator("th").textContent();
  
  if(rowId.includes(orderId)){

    await rowCount.nth(i).locator("button").first().click();
    break;
  }
}


    await page.pause();

    });