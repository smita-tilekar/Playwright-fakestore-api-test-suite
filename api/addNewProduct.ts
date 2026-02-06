import { BaseApi } from './baseApi';

export class NewProduct extends BaseApi {
  async addNewProduct(
    id: number,
    title: string,
    price: number,
    description: string,
    category: string,
    image: string
  ) {
    return this.apiContext.post('/products', {
     
      data: {
        id,
        title,
        price,
        description,
        category,
        image,
      },
    });
  }
}
