import {test,expect} from '@playwright/test';
import {PMmanager} from '../DemoBlazePageObjects/PMmanager';

test('login test',async({page})=>{

    const username='vikiguru';
    const password='test@123';
    const productName='Nexus 6';
    const Pmanager=new PMmanager(page);
    const login=Pmanager.getLoginPage();
    const home=Pmanager.getHomePage();
    await login.clickLogin();
    await login.verifylogin(username,password);
    await home.verifyaProductaddtoCart(productName);
    await expect( page.locator("h2[class='name']")).toHaveText("Nexus 6");

//     page.on("dialog", async dialog=>{
// console.log("Alert detected:", dialog.message());
//         await dialog.accept();

//     });
    await page.locator("[onclick='addToCart(3)']").click();
await page.pause();

    



    









});