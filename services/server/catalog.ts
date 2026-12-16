import 'server-only';
import { cacheLife, cacheTag } from 'next/cache';
import { db } from '@/prisma/db';

const PRODUCTS_PER_CATEGORY = 6;
const DEFAULT_MIN_PRICE = 0;
const DEFAULT_MAX_PRICE = 5000;

export async function getCatalogFilters() {
  'use cache';
  cacheLife('hours');
  cacheTag('catalog');

  const [brandRows, price] = await Promise.all([
    db.orm.public.Product.distinct('brand').all(),
    db.orm.public.Product.aggregate((agg) => ({
      min: agg.min('price'),
      max: agg.max('price'),
    })),
  ]);

  return {
    brands: brandRows.map((item) => item.brand).sort((a, b) => a.localeCompare(b)),
    minPrice: price.min ?? DEFAULT_MIN_PRICE,
    maxPrice: price.max ?? DEFAULT_MAX_PRICE,
  };
}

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
