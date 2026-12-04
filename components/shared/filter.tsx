import { cn } from 'cn';
import React from 'react';
import { Title, FilterCheckbox, RangeSlider, CheckboxFiltersGroup } from '@/components/shared';
import { Input } from '@/components/ui';

interface Props {
  className?: string;
}

export const Filter: React.FC<Props> = ({ className }) => {
  return (
    <div className={cn(className)}>
      <Title text="Фильтрация" size="sm" className="mb-5 font-bold" />

      <div className="flex flex-col gap-4">
        <FilterCheckbox text="Можно собрать" value="1" />
        <FilterCheckbox text="Новинки" value="2" />

        <div className="mt-5 border-y border-y-border py-6 pb-7">
          <p className="font-bold mb-3">Цена от и до:</p>
          <div className="flex gap-3 mb-5">
            <Input type="number" placeholder="0" min={0} max={5000} defaultValue={0} />
            <Input type="number" placeholder="5000" min={100} max={5000} defaultValue={0} />
          </div>

          <RangeSlider min={0} max={5000} step={10} value={[0, 5000]} />
        </div>

        <CheckboxFiltersGroup
          title="Бренд"
          className="mt-5"
          limit={3}
          defaultItems={[
            { text: 'Nike', value: '3' },
            { text: 'Adidas', value: '4' },
            { text: 'Apple', value: '5' },
            { text: 'Samsung', value: '6' },
            { text: 'Sony', value: '7' },
          ]}
          items={[
            { text: 'Nike', value: '3' },
            { text: 'Adidas', value: '4' },
            { text: 'Apple', value: '5' },
            { text: 'Samsung', value: '6' },
            { text: 'Sony', value: '7' },
          ]}
        />
      </div>
    </div>
  );
};
