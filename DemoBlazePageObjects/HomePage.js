class HomePage{

    constructor(page)
    {
        this.page= page;
this.productlist=page.locator("a[class='hrefch']");



    }

    async verifyaProductaddtoCart(productName){
        await this.page.locator(".card-block").first().waitFor();
        await this.productlist.allInnerTexts();
    
    console.log(await this.productlist.allInnerTexts());
   const count=await this.productlist.count();
   console.log(count);
   

    for(let i=0;i<count;i++){

        if(await this.productlist.nth(i).textContent()==productName){

            await this.productlist.nth(i).click();
            break;
        }

    }
   


}
}
 export {HomePage};