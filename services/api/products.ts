import { axiosInstance } from './instance';
import { ApiRoutes } from './api-routes';
import { Product } from '@/types/prisma';

export const search = async (query: string): Promise<Product[]> => {
  const { data } = await axiosInstance.get<Product[]>(ApiRoutes.SEARCH_PRODUCTS, {
    params: { query },
  });

  return data;
};
