import { cn } from 'cn';
import React from 'react';
import { Categories, Container, SortPopup } from '@/components/shared';
import { Category } from '@/types/prisma';

interface Props {
  categories: Category[];
  className?: string;
}

export const TopBar: React.FC<Props> = ({ categories, className }) => {
  return (
    <div className={cn('sticky top-0 py-5 shadow-lg shadow-black/2 z-10', className)}>
      <Container className="flex items-center justify-between">
        <Categories categories={categories} />
        <SortPopup />
      </Container>
    </div>
  );
};
