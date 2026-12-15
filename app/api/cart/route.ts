import { db } from '@/prisma/db';
import { NextRequest, NextResponse } from 'next/server';
import { updateCartTotalAmount } from '@/lib/update-cart-total-amount';

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get('cartToken')?.value;

    if (!token) return NextResponse.json({ totalAmount: 0, items: [] });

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

    if (!userCart) return NextResponse.json({ totalAmount: 0, items: [] });

    return NextResponse.json({
      id: userCart.id,
      userId: userCart.userId,
      items: userCart.items,
      totalAmount: userCart.totalAmount,
    });
  } catch (error) {
    console.log('[CART_GET] Server error', error);
    return NextResponse.json({ message: 'Не удалось получить корзину' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const id = Number((await req.json()).productItemId);
    let token = req.cookies.get('cartToken')?.value;

    if (!token) {
      token = crypto.randomUUID();
    }

    let userCart = await db.orm.public.Cart.where({ token }).first();

    if (!userCart) {
      userCart = await db.orm.public.Cart.create({ token });
    }

    const cartItem = await db.orm.public.CartItem.where({
      cartId: userCart.id,
      productItemId: id,
    }).first();

    if (!cartItem) {
      await db.orm.public.CartItem.create({
        cartId: userCart.id,
        productItemId: id,
      });
    }

    const updatedCart = await updateCartTotalAmount(token);

    const response = NextResponse.json(updatedCart);
    response.cookies.set('cartToken', token);
    return response;
  } catch (error) {
    console.log('[CART_POST] Server error', error);
    return NextResponse.json({ message: 'Не удалось добавить товар в корзину' }, { status: 500 });
  }
}
