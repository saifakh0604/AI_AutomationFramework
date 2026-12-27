import 'dotenv/config';

export class Env{
    static baseUrl = process.env.baseUrl ?? "https://practicesoftwaretesting.com/";
    static env = process.env.ENV??"qa";
    static apiBaseUrl = process.env.ENV??"https://api.practicesoftwaretesting.com/"
}