import React from 'react';
import { Skeleton } from '@/components/ui';

interface Props {
  className?: string;
}

export const FilterPanelSkeleton: React.FC<Props> = ({ className }) => {
  return (
    <div className="w-[280px]" aria-hidden="true">
      <Skeleton className="mb-5 h-7 w-40" />

      <div className="flex flex-col gap-4">
        <div className="mt-2 border-t border-y-border pt-6">
          <Skeleton className="mb-3 h-5 w-20" />
          <Skeleton className="mb-4 h-9 w-full rounded-md" />

          <div className="flex flex-col gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex items-center gap-2">
                <Skeleton className="h-5 w-5 rounded" />
                <Skeleton className="h-5 w-50" />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 border-y border-y-border py-6 pb-7">
          <Skeleton className="mb-3 h-5 w-32" />

          <div className="mb-5 flex gap-3">
            <Skeleton className="h-9 flex-1 rounded-md" />
            <Skeleton className="h-9 flex-1 rounded-md" />
          </div>

          <Skeleton className="mb-6 h-1 w-full rounded-full" />
        </div>

        <div className="border-b border-y-border py-2 pb-8">
          <Skeleton className="mb-3 h-5 w-24" />

          <div className="flex flex-col gap-4">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex items-center gap-2">
                <Skeleton className="h-5 w-5 rounded" />
                <Skeleton className="h-5 w-20" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
