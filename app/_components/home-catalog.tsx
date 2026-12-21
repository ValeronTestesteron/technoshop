import React from 'react';

import { cn } from 'cn';
import { getCategoriesWithProducts } from '@/services/server/catalog';

import { ProductsGroupList } from '@/components/shared/product-group-list';

import { GetSearchParams } from '@/types';

interface Props {
  searchParams?: Promise<GetSearchParams>;
  className?: string;
}

export const HomeCatalog = async ({ searchParams, className }: Props) => {
  const params = await searchParams;
  const categoryWithProducts = await getCategoriesWithProducts(params);

  if (categoryWithProducts.length === 0) {
    return <div>Товаров нет</div>;
  }

  return (
    <div className={cn(className)}>
      {categoryWithProducts.map((category) => (
        <ProductsGroupList
          className="mb-12"
          key={category.id}
          title={category.name}
          sectionId={category.slug}
          categoryId={category.id}
          items={category.products}
        />
      ))}
    </div>
  );
};
