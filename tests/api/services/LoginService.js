import { RequestHandler } from "../../utils/RequestHandler";
import {expect} from '@playwright/test';

export class LoginService{
    constructor(request){
        this.requestHandler = new RequestHandler(request);

    }

    async loginUser(apiUrl, payloads){
        const response = await this.requestHandler.post(apiUrl+'users/login', payloads);

        expect(response.ok()).toBeTruthy();
        expect(response.status()).toBe(200);

        const body = await response.json();
        console.log(body);
        return body;
    }
}