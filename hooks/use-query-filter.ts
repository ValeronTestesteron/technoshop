import React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import qs from 'qs';

interface FilterSearchParams {
  priceFrom?: number;
  priceTo?: number;
  brands?: string[];
  inStock?: string[];
}

const DEFAULT_MIN_PRICE = 0;
const DEFAULT_MAX_PRICE = 5000;

export const useQueryFilter = (minPrice = DEFAULT_MIN_PRICE, maxPrice = DEFAULT_MAX_PRICE) => {
  const searchParams = useSearchParams();
  const currentQuery = searchParams.toString();
  const router = useRouter();
  const brandQuery = searchParams.get('brand');
  const priceFromQuery = Number(searchParams.get('priceFrom'));
  const priceToQuery = Number(searchParams.get('priceTo'));
  const inStockQuery = searchParams.get('inStock');

  const [filterQuery, setFilterQuery] = React.useState<FilterSearchParams>({
    priceFrom: priceFromQuery || minPrice,
    priceTo: priceToQuery || maxPrice,
    brands: brandQuery?.split(',') || [],
    inStock: inStockQuery?.split(',') || [],
  });

  const onUpdateFilter = (patch: Partial<FilterSearchParams>) => {
    setFilterQuery((prev) => ({ ...prev, ...patch }));
  };

  React.useEffect(() => {
    const filter = {
      priceFrom: filterQuery.priceFrom !== minPrice ? filterQuery.priceFrom : undefined,
      priceTo: filterQuery.priceTo !== maxPrice ? filterQuery.priceTo : undefined,
      brand: filterQuery.brands,
      inStock: filterQuery.inStock,
    };

    const query = qs.stringify(filter, {
      arrayFormat: 'comma',
    });

    if (query === currentQuery) return;

    router.replace(`?${query}`, { scroll: false });
  }, [filterQuery, currentQuery, minPrice, maxPrice, router]);

  return {
    filterQuery,
    onUpdateFilter,
  };
};
