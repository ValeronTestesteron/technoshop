'use client';

import React from 'react';
import { toggleCheckedValue } from '@/lib/toggle-checked-value';

import { FilterCheckbox } from '@/components/shared';
import { Input } from '@/components/ui';

import { FilterChecboxProps } from '@/components/shared/filter-checkbox';
import { Search, X } from 'lucide-react';

type Item = FilterChecboxProps;

interface Props {
  title: string;
  items: Item[];
  limit?: number;
  selectedBrands?: string[];
  searchInputPlaceholder?: string;
  onChangeBrands: (brands: string[]) => void;
  className?: string;
}

export const CheckboxFiltersGroup: React.FC<Props> = ({
  title,
  items,
  limit = 6,
  selectedBrands = [],
  searchInputPlaceholder = 'Поиск...',
  onChangeBrands,
  className,
}) => {
  const [showAll, setShowAll] = React.useState(false);
  const [searchValue, setSearchValue] = React.useState('');

  const filteredCheckboxs = items.filter((item) =>
    item.text.toLowerCase().includes(searchValue.trim().toLowerCase()),
  );

  const checkboxList =
    showAll || searchValue.trim() !== '' ? filteredCheckboxs : filteredCheckboxs.slice(0, limit);

  return (
    <div className={className}>
      <p className="font-bold mb-3">{title}</p>

      <div className="relative mb-4">
        <Search size={16} className="absolute top-1/2 -translate-y-1/2 left-2 mt-[1px]" />
        <Input
          size={16}
          className="pl-8"
          placeholder={searchInputPlaceholder}
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
        {!!searchValue && (
          <X
            size={16}
            onClick={() => setSearchValue('')}
            className="absolute top-1/2 -translate-y-1/2 right-2 cursor-pointer"
          />
        )}
      </div>

      <div className="flex flex-col gap-4 max-h-76 pr-2 overflow-auto scrollbar">
        {checkboxList.map((item, index) => (
          <FilterCheckbox
            key={item.value}
            text={item.text}
            value={item.value}
            endAdornment={item.endAdornment}
            checked={selectedBrands.includes(item.value)}
            onCheckedChange={() => onChangeBrands(toggleCheckedValue(selectedBrands, item.value))}
          />
        ))}
      </div>
      {filteredCheckboxs.length > limit && (
        <div className="mt-4 cursor-pointer">
          <div onClick={() => setShowAll(!showAll)}>{showAll ? 'Скрыть' : 'Показать все'}</div>
        </div>
      )}
    </div>
  );
};
