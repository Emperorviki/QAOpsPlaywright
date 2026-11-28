const {test,expect}=require('@playwright/test');

test('login test',async ({page})=>{

    const products=page.locator(".inventory_item");
await page.goto("https://www.saucedemo.com/");
await page.locator("#user-name").fill("standard_user");
await page.locator("#password").fill("secret_sauce");
await page.locator("[type='submit']").click();
await expect (page).toHaveTitle('Swag Labs');
await page.waitForLoadState('networkidle');
const items=await page.locator(".inventory_item_name ").allTextContents();
console.log(items);
const itemCount=await products.count();
console.log(itemCount);

for(let i=0;i<itemCount;i++){
    if(await products.nth(i).locator(".inventory_item_name ").textContent()
        ==='Sauce Labs Onesie')
    {
        await products.nth(i).locator("text='Add to cart'").click();
    }
}
await page.locator(".shopping_cart_link").click();


await page.pause();

    


});


