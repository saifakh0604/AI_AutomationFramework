import {logger} from '../../utils/Logger';
import { ActionsUtil } from '../../utils/ActionsUtil'; 


export class Dashboard{
    constructor(page){
        this.page = page;
        this.actions = new ActionsUtil(page);
        this.myAccountText = page.locator("//h1[@data-test='page-title']");
        this.favouriteBtn = page.locator("//a[@routerlink='favorites']");
        this.profileBtn = page.locator("//a[@routerlink='profile']");
        this.invoicesBtn = page.locator("//a[@routerlink='invoices']");
        this.messageBtn = page.locator("//a[@routerlink='messages']");

    }

    async myAccountIsVisible(){
        return this.actions.isVisible(this.myAccountText,'DashBoard text');
    }

    async favouriteBtnIsVisible(){
        return this.actions.isVisible(this.favouriteBtn, 'Favourite Button');
    }

     async invoicesBtnIsVisible(){
        return this.actions.isVisible(this.invoicesBtn, 'Invoices Button');
    }

     async profileBtnIsVisible(){
        return this.actions.isVisible(this.profileBtn, 'Profile Button');
    }

    async messageBtnIsVisible(){
        return this.actions.isVisible(this.messageBtn, 'Message Button');
    }


}