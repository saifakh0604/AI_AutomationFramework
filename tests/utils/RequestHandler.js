import { Env } from '../../envConfig';
import { userData } from '../TestData';
import { expect } from '@playwright/test';
import { RegistrationData } from '../api/payloads/Registration';

export class RequestHandler {
    constructor(request) {
        this.request = request;
        this.apiBaseUrl = Env.apiBaseUrl;
        this.registerUserData = RegistrationData()
    }

    async registerUser() {
        await this.request.post(this.apiBaseUrl + 'users/register', {
            data: this.registerUserData
        })
    }
    // Retrive the access token
    async getToken() {
        const loginPayload = {
            'email': userData(Env.env).email,
            'password': userData(Env.env).password
        }
        let tokenResponse = await this.request.post(this.apiBaseUrl + 'users/login', {
            data: loginPayload,
            timeout:20000,
        });


        if (!tokenResponse.ok()) {
            console.log('Login status:', tokenResponse.status());
            console.log('Login body:', await tokenResponse.text());

            await this.registerUser();

            tokenResponse = await this.request.post(this.apiBaseUrl + 'users/login', {
                data: loginPayload
            });
        }

        expect(tokenResponse.ok()).toBeTruthy();
        const tokenBody = await tokenResponse.json();
        return tokenBody.access_token;

    }

    // POST METHOD
    async post(apiUrl, payloads) {

        const token = await this.getToken();
        return await this.request.post(apiUrl, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json',
            },
            data: payloads
        });
    }

    // GET METHOD
    async get(apiUrl) {
        const token = await this.getToken();
        return await this.request.get(apiUrl, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json',
            }
        })
    }
}