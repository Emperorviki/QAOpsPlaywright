class ApiUtils
{


    constructor(apiContext,loginPayload){
this.apiContext=apiContext;
this.loginPayload=loginPayload;

    }
    async getToken(){
const loginResponse=await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",

{
data:this.loginPayload
}
);

const jsonResponse=await loginResponse.json();
const token=jsonResponse.token
console.log(token);

return token;
    }

    async createOrder(orderpayload){

let response={}
response.token=await this.getToken();


        const orderResponse=await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            
            {
                data:orderpayload,
                headers:{
                    'Authorization':response.token,
                    'Content-Type':'application/json'
                },
                
        
        })
        const orderJson=await orderResponse.json();
        console.log(orderJson);
        const orderId=orderJson.orders[0];
        response.orderId=orderId;
        return response;

    }



}
module.exports={ApiUtils};