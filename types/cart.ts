import type { Cart, CartItem, Product } from './prisma';

export type CartItemProductDTO = Pick<
  Product,
  'id' | 'name' | 'slug' | 'price' | 'imageUrl' | 'shortDescription' | 'stock'
>;
export type CartItemDTO = Omit<CartItem, 'createdAt' | 'updatedAt'> & {
  createdAt: string;
  updatedAt: string;
  productItem: CartItemProductDTO;
};
export type CartDTO = Omit<Cart, 'token' | 'createdAt' | 'updatedAt'> & {
  items: CartItemDTO[];
};

export type ICartItem = {
  id: number;
  name: string;
  slug: string;
  price: number;
  imageUrl: string;
  shortDescription: string;
  stock: number;
  quantity: number;
  disabled?: boolean;
};
