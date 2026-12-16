import React from 'react';
import { getCatalogFilters } from '@/services/server/catalog';

import { Filter } from '@/components/shared';

interface Props {
  className?: string;
}

export async function FilterPanel({ className }: Props) {
  const { brands, minPrice, maxPrice } = await getCatalogFilters();
  return <Filter className={className} brands={brands} minPrice={minPrice} maxPrice={maxPrice} />;
}
