import { db } from '@/prisma/db';
import { calcCartTotalPrice } from './calc-cart-total-price';

export const updateCartTotalAmount = async (token: string) => {
  const userCart = await db.orm.public.Cart.where({ token: token })
    .include('items', (items) =>
      items
        .orderBy((item) => item.createdAt.desc())
        .include('productItem', (productItem) =>
          productItem.select(
            'id',
            'name',
            'slug',
            'price',
            'imageUrl',
            'shortDescription',
            'stock',
          ),
        ),
    )
    .first();

  if (!userCart) return null;

  const totalAmount = calcCartTotalPrice(userCart.items);

  await db.orm.public.Cart.where({ token }).update({ totalAmount });

  return {
    id: userCart.id,
    userId: userCart.userId,
    items: userCart.items,
    totalAmount,
  };
};
