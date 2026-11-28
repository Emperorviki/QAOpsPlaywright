const{test,expect,request}=require('@playwright/test');
const{ApiUtils}=require('./utils/ApiUtils');


const loginPayload={userEmail:"anishka@gmail.com",userPassword:"Iamking@000"};
const orderpayload = {"orders":[{country:"Cuba",productOrderedId:"6960eac0c941646b7a8b3e68"}]};

let response;
test.beforeAll(  async()=>{
const apiContext=await request.newContext();
const apiutils=new ApiUtils(apiContext,loginPayload);
response=await apiutils.createOrder(orderpayload);



});



    


test ('Place order', async({page})=>{

  
    await page.addInitScript(value=>{


        window.localStorage.setItem('token',value)

    },response.token);
         const products =page.locator(".card-body");
   const ProductName="ZARA COAT 3";
    
    await page.goto("https://rahulshettyacademy.com/client/");
   await page.waitForLoadState('networkidle');
  //  await page.locator(".card-body").first().waitFor();
  //  const titles=await page.locator(".card-body b").allTextContents();
  //  console.log(titles);
  //  const count=await products.count();
  //  console.log(count);

await page.locator("//button[@routerlink='/dashboard/myorders']").click();
await page.locator("tbody").waitFor();
const rowCount= await page.locator("tbody tr");

for(let i=0;i< await rowCount.count();i++){

  const rowId=await rowCount.nth(i).locator("th").textContent();
  
  if(response.orderId.includes(rowId)){

    await rowCount.nth(i).locator("button").first().click();
    break;
  }
}
    await page.pause();

    });