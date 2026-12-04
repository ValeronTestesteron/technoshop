'use client';

import React from 'react';

import { FilterCheckbox } from '@/components/shared';
import { Input } from '@/components/ui';

import { FilterChecboxProps } from '@/components/shared/filter-checkbox';
import { cn } from 'cn';
import { Search, X } from 'lucide-react';

type Item = FilterChecboxProps;

interface Props {
  title: string;
  items: Item[];
  defaultItems: Item[];
  limit?: number;
  searchInputPlaceholder?: string;
  onChange?: (values: string[]) => void;
  defaultValue?: string[];
  className?: string;
}

export const CheckboxFiltersGroup: React.FC<Props> = ({
  title,
  items,
  defaultItems,
  limit = 5,
  searchInputPlaceholder = 'Поиск...',
  className,
  onChange,
  defaultValue,
}) => {
  const [showAll, setShowAll] = React.useState(false);
  const [searchValue, setSearchValue] = React.useState('');

  const checkboxList = showAll
    ? items.filter((item) => item.text.toLowerCase().includes(searchValue.trim().toLowerCase()))
    : defaultItems.slice(0, limit);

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

      <div className="flex flex-col gap-4 max-h-100 pr-2 overflow-auto scrollbar">
        {checkboxList.map((item, index) => (
          <FilterCheckbox
            key={index}
            text={item.text}
            value={item.value}
            endAdornment={item.endAdornment}
            checked={false}
            onCheckedChange={(ids) => console.log(ids)}
          />
        ))}
        {items.length > limit && (
          <div className={cn(showAll && 'border-t border-t-border cursor-pointer pt-2 mb-2')}>
            <button onClick={() => setShowAll(!showAll)}>
              {showAll ? 'Скрыть' : 'Показать все'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
