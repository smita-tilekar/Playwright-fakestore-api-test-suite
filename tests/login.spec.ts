import { test, expect, request, APIRequestContext } from '@playwright/test';
import { LoginApi } from '../api/login';
import logincreds from '../fixtures/logincreds.json';
import { getApiBaseUrl } from '../utils/env';

test.describe('Login API', () => {
  let apiContext: APIRequestContext;
  let login: LoginApi;
  let token = '';

  test.beforeAll(async () => {
    apiContext = await request.newContext({
      baseURL: getApiBaseUrl(),
      extraHTTPHeaders: {
        'Content-Type': 'application/json; charset=utf-8',
      },
    });
    login = new LoginApi(apiContext);
    const validCred = logincreds.find((cred) => cred.expected_code === 201);
    if (!validCred) {
      throw new Error('Missing valid credentials in logincreds.json');
    }

    const { response, token: loginToken } = await login.login(
      validCred.username,
      validCred.password
    );
    expect(response.status()).toBe(201);
    token = loginToken ?? '';
  });

  test.afterAll(async () => {
    await apiContext.dispose();
  });

  test('Should Login Successfully', async () => {
    expect(token).toBeTruthy();
  });

  test('Should Login Failed', async () => {
    const invalidCreds = logincreds.filter(
      (cred) => cred.expected_code === 400
    );
    for (const cred of invalidCreds) {
      const { response } = await login.login(cred.username, cred.password);
      expect(response.status()).toBe(cred.expected_code);
    }
  });
});