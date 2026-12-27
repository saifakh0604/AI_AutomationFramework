import { BasePage } from "./BasePage";
import {ActionsUtil} from '../../utils/ActionsUtil';
import {logger} from '../../utils/Logger';

export class LoginPage extends BasePage{
    constructor(page){
        super(page);
        this.page = page;
        this.actions = new ActionsUtil(page);
        this.loginHeaderText = page.locator('//h3[text()="Login"]')
        this.emailAddressField = page.locator('#email');
        this.passwordField = page.locator('#password');
        this.loginBtn = page.locator('//input[@type="submit"]');
        this.forgotPasswordLink = page.locator('.ForgetPwd');
        this.notYetAnAccountText = page.getByText('Not yet an account? ');
        this.googleSignBtn = page.locator('//button[@aria-label="Sign in with Google"]');
        this.invalidEmailPassword = page.locator("//div[text()='Invalid email or password']");

    }

    async goto(url){
        logger.info(`Navigating to: ${url}`);
        await this.actions.goto(url);
    }

    async loginHeadertextIsVisible(){
       return await this.actions.isVisible(this.loginHeaderText,`Login Header Text`);
    }

    async login(email, password){
        logger.info("Entering Email address");
        await this.actions.inputText(this.emailAddressField, email,'Email Address');

        logger.info("Entering Password");
        await this.actions.inputText(this.passwordField,password,'Password');

        await this.actions.click(this.loginBtn,'Login Button');
    }

    async getInvalidEmailPassText(){
        return await this.actions.getText(this.invalidEmailPassword, 'INVALID EMAIL PASSWORD');
    }

    async staticWait(timeout){
        await this.page.waitForTimeout(timeout);
    }
    

    
}