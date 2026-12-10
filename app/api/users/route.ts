import { db } from '@/prisma/db';
import { NextResponse } from 'next/server';

export async function GET() {
  const users = await db.orm.public.User.select(
    'id',
    'fullName',
    'email',
    'role',
    'verified',
  ).all();

  return NextResponse.json(users);
}
