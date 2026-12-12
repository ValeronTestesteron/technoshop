import type { CartDTO, ICartItem } from '@/types';

interface CartDetails {
  items: ICartItem[];
  totalAmount: number;
}

export const getCartDetails = (data: CartDTO): CartDetails => {
  const items = data.items.map((item) => ({
    id: item.id,
    quantity: item.quantity,
    name: item.productItem.name,
    slug: item.productItem.slug,
    price: item.productItem.price,
    imageUrl: item.productItem.imageUrl,
    shortDescription: item.productItem.shortDescription,
    stock: item.productItem.stock,
  }));

  const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return { items, totalAmount };
};
