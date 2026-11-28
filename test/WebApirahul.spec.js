const {test,expect,request}=require('@playwright/test');

let token;
let orderId;
test.beforeAll(  async()=>{

    const loginPay={userEmail: "anishka@gmail.com", userPassword: "Iamking@000"};
const createod={orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};

    const coxt=await request.newContext();
  const response=
    await coxt.post("https://rahulshettyacademy.com/api/ecom/auth/login",{

data:loginPay,
    })
    const jsonres=await response.json();
    console.log(jsonres);
    token=await jsonres.token;
    console.log(token);

    const orderRes=await coxt.post("https://rahulshettyacademy.com/api/ecom/order/create-order",{

data:createod,
headers:{
'Authorization':token,
'Content-type':'application/json',
}


})
const orderJson=await orderRes.json();
orderId=orderJson.orders[0];
console.log(orderId);

})

test("ApiLogin", async ({page})=>
    {

        await page.addInitScript(value=>{

            window.localStorage.setItem('token',value)

        },token);
         await page.goto("https://rahulshettyacademy.com/client/");
   await page.waitForLoadState('networkidle');
   await page.locator("//button[@routerlink='/dashboard/myorders']").click();
   await page.pause();
   

})




