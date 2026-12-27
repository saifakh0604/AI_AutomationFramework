import {test, expect} from '../../fixtures/customFixture';
import {Env} from '../../../envConfig';
import {userData} from '../../TestData';

const url = Env.baseUrl;
const env = Env.env;

const data = userData(env);
const email = data.email;
const password = data.password;


test.describe('Dashboard Test',async ()=>{

    test("Button Visibility", async({pageFactory})=>{

        await pageFactory.loginPage.goto(url+'auth/login');
        await pageFactory.loginPage.login(email,password);

        const accountTextVisible = await pageFactory.dashBoardPage.myAccountIsVisible();
        expect(accountTextVisible).toBeTruthy();

        const favouriteBtnVisible = await pageFactory.dashBoardPage.favouriteBtnIsVisible();
        expect(favouriteBtnVisible).toBeTruthy();

        const profileBtnVisible = await pageFactory.dashBoardPage.profileBtnIsVisible();
        expect(profileBtnVisible).toBeTruthy();

        const messageBtnVisible = await pageFactory.dashBoardPage.messageBtnIsVisible();
        expect(messageBtnVisible).toBeTruthy();

        const invoicesBtnVisible = await pageFactory.dashBoardPage.invoicesBtnIsVisible();
        expect(invoicesBtnVisible).toBeTruthy();
    });
})