'use client';

import React from 'react';
import Link from 'next/link';

import { cn } from 'cn';
import { useCategoryStore } from '@/app/store/category';
import { Category } from '@/services/categories';
import { Api } from '@/services/api-client';

interface Props {
  className?: string;
}

export const Categories: React.FC<Props> = ({ className }) => {
  const categoryActiveId = useCategoryStore((state) => state.activeId);
  const [categories, setCatigories] = React.useState<Category[]>([]);

  React.useEffect(() => {
    Api.categories
      .getAll()
      .then((items) => setCatigories(items))
      .catch((error) => console.log(error));
  }, []);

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
