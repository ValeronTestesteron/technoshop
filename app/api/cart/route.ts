import { db } from '@/prisma/db';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const token = req.cookies.get('cartToken')?.value;

  /*if (!token) return NextResponse.json({ totalAmount: 0, items: [] });*/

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
}
