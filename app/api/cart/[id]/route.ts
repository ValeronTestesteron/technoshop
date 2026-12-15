import { updateCartTotalAmount } from '@/lib/update-cart-total-amount';
import { db } from '@/prisma/db';
import { NextRequest, NextResponse } from 'next/server';

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const id = Number((await params).id);
    const { quantity } = await req.json();
    const token = req.cookies.get('cartToken')?.value;

    if (!token) return NextResponse.json({ error: 'Cart token not found' });

    const cartItem = await db.orm.public.CartItem.where({ id }).first();

    if (!cartItem) return NextResponse.json({ error: 'Cart item not found' });

    await db.orm.public.CartItem.where({ id }).update({ quantity });

    const updatedUserCart = await updateCartTotalAmount(token);

    return NextResponse.json(updatedUserCart);
  } catch (error) {
    console.log('[CART_PATCH] Server error', error);
    return NextResponse.json({ message: 'Не удалось обнавить корзину' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const id = Number((await params).id);
    const token = req.cookies.get('cartToken')?.value;

    if (!token) return NextResponse.json({ error: 'Cart token not found' });

    const cartItem = await db.orm.public.CartItem.where({ id }).first();

    if (!cartItem) return NextResponse.json({ error: 'Cart item not found' });

    await db.orm.public.CartItem.where({ id }).delete();

    const updatedUserCart = await updateCartTotalAmount(token);

    return NextResponse.json(updatedUserCart);
  } catch (error) {
    console.log('[CART_DELETE] Server error', error);
    return NextResponse.json({ message: 'Не удалось удалить товар из корзину' }, { status: 500 });
  }
}
