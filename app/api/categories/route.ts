import { db } from '@/prisma/db';
import { NextResponse } from 'next/server';

export async function GET() {
  const categories = await db.orm.public.Category.all();

  return NextResponse.json(categories);
}
