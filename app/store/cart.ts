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
  addCartItem: (id: number) => Promise<void>;
  deleteCartItem: (id: number) => Promise<void>;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  error: false,
  loading: true,
  totalAmount: 0,

  fetchCartItems: async () => {
    try {
      set({ loading: true, error: false });
      const data = await Api.cart.getCart();
      set({ ...getCartDetails(data), loading: false });
    } catch (e) {
      console.log(e);
      set({ loading: false, error: true });
    }
  },
  updateItemQuantity: async (id: number, quantity: number) => {
    try {
      set({ loading: true, error: false });
      const data = await Api.cart.updateItemQuantity(id, quantity);
      set({ ...getCartDetails(data), loading: false });
    } catch (e) {
      console.log(e);
      set({ loading: false, error: true });
    }
  },
  addCartItem: async (id: number) => {
    try {
      set({ loading: true, error: false });
      const data = await Api.cart.addCartItem(id);
      set({ ...getCartDetails(data), loading: false });
    } catch (e) {
      console.log(e);
      set({ loading: false, error: true });
    }
  },
  deleteCartItem: async (id: number) => {
    try {
      set((state) => ({
        loading: true,
        error: false,
        items: state.items.map((item) => (item.id === id ? { ...item, disabled: true } : item)),
      }));
      const data = await Api.cart.deleteCartItem(id);
      set({ ...getCartDetails(data), loading: false, error: false });
    } catch (e) {
      console.log(e);
      set((state) => ({
        error: true,
        loading: false,
        items: state.items.map((item) => (item.id === id ? { ...item, disabled: false } : item)),
      }));
      throw e;
    }
  },
}));
