import React from 'react';

import { Skeleton } from '@/components/ui';
import { cn } from 'cn';
import { Container } from '../container';

interface Props {
  className?: string;
}

export const TopBarSkeleton: React.FC<Props> = ({ className }) => {
  return (
    <div
      className={cn('sticky top-0 z-10 bg-background py-5 shadow-lg shadow-black/2', className)}
      aria-hidden="true">
      <Container className="flex items-center justify-between gap-6">
        <Skeleton className="h-5 w-[800px] max-w-full" />
        <Skeleton className="h-5 w-60" />
      </Container>
    </div>
  );
};
