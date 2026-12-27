import { RequestHandler } from "../../utils/RequestHandler";
import {request} from '@playwright/test';

export class BrandService{
    constructor(request){
        this.request = request;
        this.requestHandler = new RequestHandler(request);
    }

    async getAllBrands(apiUrl){
      return  await this.requestHandler.get(apiUrl+'brands')
    }
}