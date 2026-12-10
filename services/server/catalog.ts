import { cacheLife, cacheTag } from 'next/cache';
import { db } from '@/prisma/db';

const PRODUCTS_PER_CATEGORY = 6;

export async function getCategories() {
  'use cache';
  cacheLife('hours');
  cacheTag('catalog');

  return db.orm.public.Category.select('id', 'name', 'slug').all();
}

export async function getCategoriesWithProducts() {
  'use cache';
  cacheLife('hours');
  cacheTag('catalog');

  return db.orm.public.Category.select('id', 'name', 'slug')
    .include('products', (queryProduct) =>
      queryProduct
        .select('id', 'name', 'slug', 'shortDescription', 'brand', 'imageUrl', 'price')
        .limit(PRODUCTS_PER_CATEGORY),
    )
    .all();
}
