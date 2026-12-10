import React from 'react';
import { cn } from 'cn';

import { getCategories } from '@/services/server/catalog';

import { Container } from './container';
import { Categories } from './categories';
import { SortPopup } from './sort-popup';

interface Props {
  className?: string;
}

export const TopBar = async ({ className }: Props) => {
  const categories = await getCategories();
  return (
    <div className={cn('sticky top-0 py-5 shadow-lg shadow-black/2 z-10', className)}>
      <Container className="flex items-center justify-between">
        <Categories categories={categories} />
        <SortPopup />
      </Container>
    </div>
  );
};
