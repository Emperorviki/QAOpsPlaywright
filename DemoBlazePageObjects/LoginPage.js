class LoginPage{



    constructor(page){
this.page= page;
this.username= page.locator("#loginusername");
this.password=page.locator("#loginpassword");
this.signInBtn=page.getByRole("button", {name: 'Log in'});

    }

    async clickLogin(){
        await this.page.goto("https://www.demoblaze.com/index.html");
        await this.page.locator('#login2').click();
    }

    async verifylogin(username,password){
        await this.username.fill(username);
        await this.password.fill(password);
        await this.signInBtn.click();

    }
}
export { LoginPage };