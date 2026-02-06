import { APIRequestContext } from '@playwright/test';


export abstract class BaseApi {
   readonly apiContext: APIRequestContext;

  constructor(apiContext: APIRequestContext) {
    this.apiContext = apiContext;
  }

  
}
