import React from 'react';
import { cn } from 'cn';
import { ProductCardSkeleton } from '@/components/shared/skeleton/product-card-skeleton';

interface Props {
  itemsCount: number;
  className?: string;
}

export const ProductGroupListSkeleton: React.FC<Props> = ({ itemsCount = 6, className }) => {
  const skeletons = Array.from({ length: itemsCount });

  return (
    <div
      className={cn(
        'grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:gap-8',
        className,
      )}>
      {skeletons.map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
};
