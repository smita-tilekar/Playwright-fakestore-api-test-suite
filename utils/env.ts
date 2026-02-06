export type AuthCredentials = {
  username: string;
  password: string;
};

export const getApiBaseUrl = (): string => {
  return process.env.BASE_URL || 'https://fakestoreapi.com';
};

