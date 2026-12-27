import {test, expect} from '../../fixtures/customFixture';
import {userData} from '../../TestData';
import { LoginService } from '../services/LoginService';
import { Env } from '../../../envConfig';

const apiUrl = Env.apiBaseUrl;
const env = Env.env;
const data = userData(env);

const loginDetails = {
    'email':data.email,
    'password':data.password
}

test('Login Via api', async({serviceFactory})=>{

    await serviceFactory.loginService.loginUser(apiUrl,loginDetails);
})