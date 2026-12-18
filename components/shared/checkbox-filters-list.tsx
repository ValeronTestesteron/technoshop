import React from 'react';

import { toggleCheckedValue } from '@/lib/toggle-checked-value';

import { FilterCheckbox } from '@/components/shared/filter-checkbox';

interface Props {
  title?: string;
  className?: string;
  selectedStock?: string[];
  onChangeStock: (stock: string[]) => void;
}

export const CheckboxFiltersList: React.FC<Props> = ({
  title,
  selectedStock = [],
  onChangeStock,
  className,
}) => {
  const items = [
    { text: 'Да', value: '1' },
    { text: 'Нет', value: '2' },
  ];

  return (
    <div className={className}>
      <p className="font-bold mb-3">{title}</p>
      <div className="flex flex-col gap-4">
        {items.map((item) => (
          <FilterCheckbox
            key={item.value}
            text={item.text}
            value={item.value}
            checked={selectedStock.includes(item.value)}
            onCheckedChange={() => onChangeStock(toggleCheckedValue(selectedStock, item.value))}
          />
        ))}
      </div>
    </div>
  );
};
