import { test, expect, request, APIRequestContext } from '@playwright/test';
import { NewProduct } from '../api/addNewProduct';
import { LoginApi } from '../api/login';
import logincreds from '../fixtures/logincreds.json';
import newproductadd from '../fixtures/newproductadd.json';
import invalidProducts from '../fixtures/newproductadd.invalid.json';
import { getApiBaseUrl } from '../utils/env';

test.describe('add new product', () => {
  let apiContext: APIRequestContext;
  let newproduct: NewProduct;

  test.beforeAll(async () => {
    const baseHeaders = {
      'Content-Type': 'application/json; charset=utf-8',
    };
    const authContext = await request.newContext({
      baseURL: getApiBaseUrl(),
      extraHTTPHeaders: baseHeaders,
    });
    const login = new LoginApi(authContext);
    const validCred = logincreds.find((cred) => cred.expected_code === 201);
    if (!validCred) {
      throw new Error('Missing valid credentials in logincreds.json');
    }
    const { token } = await login.login(validCred.username, validCred.password);
    await authContext.dispose();

    apiContext = await request.newContext({
      baseURL: getApiBaseUrl(),
      extraHTTPHeaders: token
        ? { ...baseHeaders, Authorization: `Bearer ${token}` }
        : baseHeaders,
    });
    newproduct = new NewProduct(apiContext);
  });

  test.afterAll(async () => {
    await apiContext.dispose();
  });

  test('add new product', async () => {
    const successfulProducts = newproductadd.filter(
      (product) => product.expected_code === 201
    );
    for (const product of successfulProducts) {
      const price = Number(product.price);
      const id=Number(product.id);
      const response = await newproduct.addNewProduct(
        id,
        product.title,
        price,
        product.description,
        product.category,
        product.image
      );
      expect(response.status()).toBe(201);
      expect(response.ok()).toBeTruthy();
      console.log('Response is', response);
      const body = await response.json();
      console.log('Body is', body);
      expect(body.id).toEqual(expect.any(Number));
      expect(body.title).toBe(product.title);
      expect(body.price).toBe(price);
      expect(body.description).toBe(product.description);
      expect(body.category).toBe(product.category);
      expect(body.image).toBe(product.image);
    }
  });


  test('Add new product with Invalid data', async () => {
    for (const product of invalidProducts) {
      const id = Number(product.id);
      const price = Number(product.price);
      const response = await newproduct.addNewProduct(
        id,
        product.title,
        price,
        product.description,
        product.category,
        product.image
      );
      // Fake Store API accepts most payloads and still returns 201.
      expect(response.status()).toBe(201);
      expect(response.ok()).toBeTruthy();
      console.log('Status when invalid data provided', response.status());
    }
  });
});