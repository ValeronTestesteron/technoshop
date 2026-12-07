import { Models } from '@/prisma/contract';
import { Scalars } from '@prisma/orm-postgres/contract-types';
import { axiosInstance } from './instance';
import { ApiRoutes } from './api-routes';

export type Product = Scalars<Models.public_Product>;

export const search = async (query: string): Promise<Product[]> => {
  const { data } = await axiosInstance.get<Product[]>(ApiRoutes.SEARCH_PRODUCTS, {
    params: { query },
  });

  return data;
};
