import { LoginPage } from '../DemoBlazePageObjects/LoginPage';
import { HomePage } from '../DemoBlazePageObjects/HomePage';

class PMmanager{

constructor(page){
    this.page=page;

    this.login=new LoginPage(this.page);
    this.home=new HomePage(this.page);

    
}
getLoginPage(){
    return this.login;
}
getHomePage(){
    return this.home;
}


}
export {PMmanager};