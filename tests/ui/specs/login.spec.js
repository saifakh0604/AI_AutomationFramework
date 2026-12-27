import { describe } from 'node:test';
import {test, expect} from '../../fixtures/customFixture';
import {Env} from '../../../envConfig';
import { userData } from '../../TestData';
import { dataFactory } from '../../dataFactory';

const url = Env.baseUrl;
const env = Env.env;

const data = userData(env);
const fakeData = dataFactory();

const emailAddress = data.email;
const password = data.password;
const invalidEmail = fakeData.email;
const invalidPassword = fakeData.password;
const invalidEmailPassError = data.invalidEmailPassError;

test.describe('Login Screen',async()=>{

    test('Verify user can login in application using valid credentials', async({pageFactory, serviceFactory})=>{
        //await serviceFactory.registrationService.registerNewUser();

        // navigating to login screen.
        await pageFactory.loginPage.goto(url+'auth/login');
        
        // Check visiblity of login header
        const loginHeaderTextIsVisible = await pageFactory.loginPage.loginHeadertextIsVisible();
        expect(loginHeaderTextIsVisible).toBeTruthy();

        // Entering login valid credentials and validate the dashboard text.
        await pageFactory.loginPage.login(emailAddress, password);
        const dashBoardTextIsVisible = await pageFactory.dashBoardPage.myAccountIsVisible();
        expect(dashBoardTextIsVisible).toBeTruthy();

    })

    test("Verify user not able to login using invalid credntials",async({pageFactory})=>{
        // navigating to login screen.
        await pageFactory.loginPage.goto(url+'auth/login');
        
        // Check visiblity of login header
        const loginHeaderTextIsVisible = await pageFactory.loginPage.loginHeadertextIsVisible();
        expect(loginHeaderTextIsVisible).toBeTruthy();

        // Entering login valid credentials and validate the dashboard text.
        await pageFactory.loginPage.login(invalidEmail, invalidPassword);
        let invalidEmailPassTextIsVisible = await pageFactory.loginPage.getInvalidEmailPassText();
        expect(invalidEmailPassTextIsVisible).toBe(invalidEmailPassError);


        // Entering validate email but not valid password.
        await pageFactory.loginPage.login(emailAddress, invalidPassword);
        invalidEmailPassTextIsVisible = await pageFactory.loginPage.getInvalidEmailPassText();
        expect(invalidEmailPassTextIsVisible).toBe(invalidEmailPassError);


        // Entering valid password but not valid email.
        await pageFactory.loginPage.login(invalidEmail, password);
        invalidEmailPassTextIsVisible = await pageFactory.loginPage.getInvalidEmailPassText();
        expect(invalidEmailPassTextIsVisible).toBe(invalidEmailPassError);


    })
})