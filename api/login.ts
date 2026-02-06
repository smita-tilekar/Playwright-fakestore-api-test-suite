import { BaseApi } from './baseApi';

export class LoginApi extends BaseApi {

  async login(username: string, password: string) {
    const response = await this.apiContext.post('/auth/login', {
      data: { username, password },
    });
    let token: string | undefined;
    try {
      const body = await response.json();
      token = body?.token as string | undefined;
    } catch {
      token = undefined;
    }
    return { response, token };
  }
}