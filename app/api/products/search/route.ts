import { db } from '@/prisma/db';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get('query') || '';

  const products = await db.orm.public.Product.where((product) =>
    product.name.ilike(`%${query}%`),
  ).all();

  return NextResponse.json(products);
}
