'use client';

import React from 'react';
import Link from 'next/link';

import { cn } from 'cn';
import { useCategoryStore } from '@/app/store/category';

interface Props {
  className?: string;
}

const categories = [
  { id: 1, name: 'Процессоры' },
  { id: 2, name: 'Материнские платы' },
  { id: 3, name: 'Видеокарты' },
  { id: 4, name: 'Оперативная память' },
  { id: 5, name: 'Накопители' },
  { id: 6, name: 'Мониторы' },
];

export const Categories: React.FC<Props> = ({ className }) => {
  const categoryActiveId = useCategoryStore((state) => state.activeId);

  return (
    <nav aria-label="Категории товаров">
      <ul className={cn('inline-flex gap-6', className)}>
        {categories.map((cat) => (
          <li key={cat.id}>
            <Link
              href={`/#${cat.name}`}
              className={cn(
                'flex flex-col justify-center gap-3 transition-all hover:text-primary leading-tight',
                categoryActiveId === cat.id && 'text-primary',
              )}>
              {cat.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};
