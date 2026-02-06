import { test, expect, request, APIRequestContext } from '@playwright/test';
import { getAllProduct } from '../api/getAllProduct';
import { getApiBaseUrl } from '../utils/env';

let apiContext: APIRequestContext;
let productsApi: getAllProduct;

test.describe('get all products', () => {
  test.beforeAll(async () => {
    apiContext = await request.newContext({
      baseURL: getApiBaseUrl(),
      extraHTTPHeaders: {
        'Content-Type': 'application/json; charset=utf-8',
      },
    });
    productsApi = new getAllProduct(apiContext);
   
  });

 
  test('GET /products returns list', async () => {
    const response = await productsApi.getAllProducts();
    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    console.log('Response is', body);
    expect(Array.isArray(body)).toBeTruthy();
  });

  test('when end points are wrong',async()=>{

    const response= await productsApi.getAppProductWrongEndPoint();
    expect(response.status()).toBe(404);
   
   
  })

  test.afterAll(async () => {
    await apiContext.dispose();
  });

});