const {test, expect}=require('@playwright/test');

test('First Playwright test', async ({browser})=>
{
const context= await browser.newContext();
const page=await context.newPage();
await page.goto("https://4khdhub.one/");
}

);
test.only('Without Browser fixture', async({page})=>
    {

await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
await page.locator("#username").fill("Rahulshetty");
await page.locator("[type='password']").fill("learning");
await page.screenshot({path :'screen.png'});
await page.locator("[type='submit']").click();
console.log(await page.locator("[style*='block']").textContent());



});

test('Select by dropdown test', async({page})=>
    {
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const dropdown=page.locator("select.form-control");
await dropdown.selectOption("consult");
await page.locator("span.checkmark").last().click();
await page.locator("#okayBtn").click();
await expect(page.locator("span.checkmark").last()).toBeChecked();
await page.locator("#terms").click();
await expect(page.locator("#terms")).toBeChecked();
await page.locator("#terms").uncheck();
 expect(await page.locator("#terms").isChecked()).toBeFalsy();


// await page.pause();
}); 

test(' Window handling playwright', async({browser})=>{

    const context= await browser.newContext();
    const page =await context.newPage();
  const userName=page.locator("#username");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const docuLink=await page.locator("[href*='documents-request']");
    const [newPage]= await Promise.all([
 context.waitForEvent('page'),
    docuLink.click(),
    ]);
    const text=await newPage.locator("[class='im-para red']").textContent();
     const Arraytext=text.split("@");
     const domain =Arraytext[1].split(" ")[0];

    // console.log(domain);
    await  userName.fill(domain);
    const email=await userName.inputValue();
    console.log(email);
    

   
   
    


    
});