import { Env } from "../../../envConfig";
import {test, expect} from '../../fixtures/customFixture';
import { logger } from "../../utils/Logger";

const env = Env.env;
const apiBaseUrl = Env.apiBaseUrl;

test.only("GET All Brands", async({serviceFactory})=>{
  const response =   await serviceFactory.brandService.getAllBrands(apiBaseUrl);

  expect(response.status()).toBe(200);
  const responseBody = await response.json();

  console.log(responseBody);
})