import { Models } from '@/prisma/contract';
import { Scalars } from '@prisma/orm-postgres/contract-types';
import { axiosInstance } from './instance';
import { ApiRoutes } from './api-routes';

export type Category = Scalars<Models.public_Category>;

export const getAll = async (): Promise<Category[]> => {
  const { data } = await axiosInstance.get<Category[]>(ApiRoutes.CATEGORIES);

  return data;
};
