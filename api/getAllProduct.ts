import { BaseApi } from './baseApi';

export class getAllProduct extends BaseApi {
  async getAllProducts() {
    return this.apiContext.get('/products');
  }

  async getAppProductWrongEndPoint(){

    return this.apiContext.get('/productss');
  }
}
