import { axiosInstance } from './instance';
import { ApiRoutes } from './api-routes';
import { CartDTO } from '@/types';

export const getCart = async (): Promise<CartDTO> => {
  const { data } = await axiosInstance.get<CartDTO>(ApiRoutes.CART);

  return data;
};

export const updateItemQuantity = async (id: number, quantity: number): Promise<CartDTO> => {
  const { data } = await axiosInstance.patch<CartDTO>(`${ApiRoutes.CART}/${id}`, { quantity });

  return data;
};

export const deleteCartItem = async (id: number): Promise<CartDTO> => {
  const { data } = await axiosInstance.delete<CartDTO>(`${ApiRoutes.CART}/${id}`);

  return data;
};

export const addCartItem = async (id: number): Promise<CartDTO> => {
  const { data } = await axiosInstance.post<CartDTO>(ApiRoutes.CART, { productItemId: id });

  return data;
};
