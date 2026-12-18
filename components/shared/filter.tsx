'use client';

import React from 'react';
import { cn } from 'cn';
import { useQueryFilter } from '@/hooks/use-query-filter';

import {
  Title,
  CheckboxFiltersGroup,
  PriceFiltersGroup,
  CheckboxFiltersList,
} from '@/components/shared';

interface Props {
  brands: string[];
  minPrice: number;
  maxPrice: number;
  className?: string;
}

export const Filter: React.FC<Props> = ({ brands, minPrice = 0, maxPrice = 5000, className }) => {
  const brandsFilter = brands && brands.map((brand) => ({ text: brand, value: brand }));
  const { filterQuery, onUpdateFilter } = useQueryFilter(minPrice, maxPrice);
  console.log(filterQuery.inStock);

  return (
    <div className={cn(className)}>
      <Title text="Фильтрация" size="sm" className="mb-5 font-bold" />

      <div className="flex flex-col gap-4">
        <CheckboxFiltersGroup
          title="Бренд"
          className="mt-2 border-t border-y-border pt-6"
          limit={6}
          items={brandsFilter}
          selectedBrands={filterQuery.brands}
          onChangeBrands={(brands) => onUpdateFilter({ brands })}
        />

        <div className="mt-3 border-y border-y-border py-6 pb-7">
          <PriceFiltersGroup
            minPrice={minPrice}
            maxPrice={maxPrice}
            prices={{ priceFrom: filterQuery.priceFrom, priceTo: filterQuery.priceTo }}
            onChangePrice={(price) => onUpdateFilter(price)}
          />
        </div>

        <CheckboxFiltersList
          className="border-b border-y-border py-2 pb-8"
          title="Наличие"
          selectedStock={filterQuery.inStock}
          onChangeStock={(inStock) => onUpdateFilter({ inStock })}
        />
      </div>
    </div>
  );
};
