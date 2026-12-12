import { axiosInstance } from './instance';
import { ApiRoutes } from './api-routes';
import { CartDTO } from '@/types';

export const fetchCart = async (): Promise<CartDTO> => {
  const { data } = await axiosInstance.get<CartDTO>(ApiRoutes.CART);

  return data;
};
