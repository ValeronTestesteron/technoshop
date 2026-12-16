import React from 'react';
import { cn } from 'cn';

import { Title, FilterCheckbox, RangeSlider, CheckboxFiltersGroup } from '@/components/shared';
import { Input } from '@/components/ui';

interface Props {
  brands: string[];
  minPrice: number;
  maxPrice: number;
  className?: string;
}

export const Filter: React.FC<Props> = ({ brands, minPrice, maxPrice, className }) => {
  const brandsFilter = brands && brands.map((brand) => ({ text: brand, value: brand }));

  return (
    <div className={cn(className)}>
      <Title text="Фильтрация" size="sm" className="mb-5 font-bold" />

      <div className="flex flex-col gap-4">
        <CheckboxFiltersGroup
          title="Бренд"
          className="mt-2 border-t border-y-border pt-6"
          limit={6}
          items={brandsFilter}
        />

        <div className="mt-3 border-y border-y-border py-6 pb-7">
          <p className="font-bold mb-3">Цена от и до:</p>
          <div className="flex gap-3 mb-5">
            <Input
              type="number"
              placeholder={String(minPrice)}
              min={minPrice}
              max={maxPrice}
              defaultValue={minPrice}
            />
            <Input
              type="number"
              placeholder={String(maxPrice)}
              min={minPrice}
              max={maxPrice}
              defaultValue={maxPrice}
            />
          </div>

          <RangeSlider min={minPrice} max={maxPrice} step={10} value={[minPrice, maxPrice]} />
        </div>

        <div className="border-b border-y-border py-2 pb-8">
          <p className="font-bold mb-3">Наличие</p>
          <div className="flex flex-col gap-4">
            <FilterCheckbox text="Да" value="1" />
            <FilterCheckbox text="Нет" value="2" />
          </div>
        </div>
      </div>
    </div>
  );
};
