import { create } from 'zustand';
import { Api } from '@/services/api/api-client';
import { getCartDetails } from '@/lib';

import type { ICartItem } from '@/types/cart';

interface CartState {
  loading: boolean;
  error: boolean;
  totalAmount: number;
  items: ICartItem[];
  fetchCartItems: () => Promise<void>;
  updateItemQuantity: (id: number, quantity: number) => Promise<void>;
  addCartItem: (values: any) => Promise<void>;
  removeCartItem: (id: number) => Promise<void>;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  error: false,
  loading: true,
  totalAmount: 0,

  fetchCartItems: async () => {
    try {
      const data = await Api.cart.fetchCart();
      set({ ...getCartDetails(data), loading: false });
    } catch (e) {
      console.log(e);
      set({ loading: false, error: true });
    }
  },
  updateItemQuantity: async (id: number, quantity: number) => {},
  addCartItem: async (values: any) => {},
  removeCartItem: async (id: number) => {},
}));
