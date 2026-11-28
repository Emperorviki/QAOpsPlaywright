const{test,expect,request}=require('@playwright/test');

let token;
let orderId;
test.beforeAll(  async()=>{

const loginPayload={userEmail:"anishka@gmail.com",userPassword:"Iamking@000"};
const orderpayload = {"orders":[{country:"India",productOrderedId:"6960eac0c941646b7a8b3e68"}]};
const apiContext=await request.newContext();
const loginResponse=await apiContext.post
("https://rahulshettyacademy.com/api/ecom/auth/login",

{
data:loginPayload
}
);


expect(loginResponse.ok()).toBeTruthy();

const jsonResponse=await loginResponse.json();
token=jsonResponse.token;
console.log(token);
const orderResponse=await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
    
    {
        data:orderpayload,
        headers:{
            'Authorization':token,
            'Content-Type':'application/json'
        },
        

})
const orderJson=await orderResponse.json();
console.log(orderJson);
orderId=orderJson.orders[0];
});



    


test ('client duplicate ', async({page})=>{


    await page.addInitScript(value=>{


        window.localStorage.setItem('token',value)

    },token);
         const products =page.locator(".card-body");
   const ProductName="ZARA COAT 3";
    
    await page.goto("https://rahulshettyacademy.com/client/");
   await page.waitForLoadState('networkidle');
   await page.locator(".card-body").first().waitFor();
   const titles=await page.locator(".card-body b").allTextContents();
   console.log(titles);
   const count=await products.count();
   console.log(count);

await page.locator("//button[@routerlink='/dashboard/myorders']").click();
await page.locator("tbody").waitFor();
const rowCount= await page.locator("tbody tr");

for(let i=0;i< await rowCount.count();i++){

  const rowId=await rowCount.nth(i).locator("th").textContent();
  
  if(orderId.includes(rowId)){

    await rowCount.nth(i).locator("button").first().click();
    break;
  }
}
    await page.pause();

    });