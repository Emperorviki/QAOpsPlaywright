const {test,expect}=require('@playwright/test');

test('justValidate',async({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    
   await expect( page.locator("#displayed-text")).toBeVisible();
   
   await page.locator("#hide-textbox").click();
   await expect( page.locator("#displayed-text")).toBeHidden();
await page.pause();
   page.on('dialog',dialog=>
    
    dialog.accept());
   await page.locator("#confirmbtn").click();

   await page.locator("#mousehover").hover();


});
test.only('Frame',async({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    
   
    const framepage=await page.frameLocator("#iframe-name");
    await framepage.locator("a[href*='lifetime-access']").nth(1).click();
});