import React from 'react';
import { Skeleton } from '@/components/ui';
import { cn } from 'cn';

interface Props {
  className?: string;
}

export const ProductCardSkeleton: React.FC<Props> = ({ className }) => {
  return (
    <div className={cn('', className)}>
      <div className="w-full" aria-hidden="true">
        <Skeleton className="h-[300px] w-full rounded-lg" />

        <Skeleton className="mt-3 mb-1 h-[26px] w-2/3" />

        <div className="space-y-1.5">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </div>

        <div className="mt-5 flex items-center justify-between">
          <Skeleton className="h-8 w-24" />
          <Skeleton className="h-10 w-24 rounded-lg" />
        </div>
      </div>
    </div>
  );
};
