import 'server-only';
import { cacheLife, cacheTag } from 'next/cache';
import { db } from '@/prisma/db';

import type { GetSearchParams } from '@/types/search-params';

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

export async function getCategoriesWithProducts(params: GetSearchParams = {}) {
  'use cache';
  cacheLife('hours');
  cacheTag('catalog');

  const priceFrom = Number(params?.priceFrom);
  const priceTo = Number(params?.priceTo);
  const brands = params.brand ? params.brand.split(',') : undefined;
  const inStock = params.inStock ? params.inStock.split(',') : undefined;

  const categoriesWithProducts = await db.orm.public.Category.select('id', 'name', 'slug')
    .include('products', (queryProduct) => {
      let query = queryProduct;
      const hasInStock = inStock?.includes('1');
      const hasOutOfStock = inStock?.includes('2');

      if (Number.isFinite(priceFrom))
        query = query.where((product) => product.price.gte(priceFrom));
      if (Number.isFinite(priceTo)) query = query.where((product) => product.price.lte(priceTo));
      if (brands?.length) query = query.where((product) => product.brand.in(brands));
      if (hasInStock && !hasOutOfStock) query = query.where((product) => product.stock.gt(0));
      if (hasOutOfStock && !hasInStock) query = query.where((product) => product.stock.eq(0));

      return query
        .select('id', 'name', 'slug', 'shortDescription', 'brand', 'imageUrl', 'price')
        .limit(PRODUCTS_PER_CATEGORY);
    })
    .all();

  return categoriesWithProducts.filter((category) => category.products.length > 0);
}
