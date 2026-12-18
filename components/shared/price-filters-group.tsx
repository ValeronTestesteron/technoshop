'use client';
import React from 'react';

import { RangeSlider } from '@/components/shared';
import { Input } from '@/components/ui';

type PriceValues = {
  priceFrom?: number;
  priceTo?: number;
};

interface Props {
  minPrice: number;
  maxPrice: number;
  prices: PriceValues;
  onChangePrice: (price: PriceValues) => void;
  className?: string;
}

export const PriceFiltersGroup: React.FC<Props> = ({
  minPrice,
  maxPrice,
  prices,
  onChangePrice,
  className,
}) => {
  return (
    <>
      <p className="font-bold mb-3">Цена от и до:</p>
      <div className="flex gap-3 mb-5">
        <Input
          type="number"
          value={prices.priceFrom}
          placeholder={String(minPrice)}
          min={minPrice}
          max={maxPrice}
          onChange={(e) => onChangePrice({ priceFrom: Number(e.target.value) })}
        />
        <Input
          type="number"
          value={prices.priceTo}
          placeholder={String(maxPrice)}
          min={minPrice}
          max={maxPrice}
          onChange={(e) => onChangePrice({ priceTo: Number(e.target.value) })}
        />
      </div>

      <RangeSlider
        min={minPrice}
        max={maxPrice}
        step={1000}
        value={[prices.priceFrom ?? minPrice, prices.priceTo ?? maxPrice]}
        onValueCommitted={([priceFrom = minPrice, priceTo = maxPrice]) =>
          onChangePrice({ priceFrom, priceTo })
        }
      />
    </>
  );
};
