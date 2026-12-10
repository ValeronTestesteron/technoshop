'use client';

import React from 'react';
import Link from 'next/link';

import { cn } from 'cn';
import { useCategoryStore } from '@/app/store/category';
import { Category } from '@/types/prisma';

interface Props {
  categories: Category[];
  className?: string;
}

export const Categories: React.FC<Props> = ({ categories, className }) => {
  const categoryActiveId = useCategoryStore((state) => state.activeId);

  return (
    <nav aria-label="Категории товаров">
      <ul className={cn('inline-flex gap-6', className)}>
        {categories.map((cat) => (
          <li key={cat.id}>
            <Link
              href={`/#${cat.slug}`}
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
