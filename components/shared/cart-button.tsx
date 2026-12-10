import React from 'react';
import { cn } from 'cn';

import { Button } from '@/components/ui';
import { ShoppingCart } from 'lucide-react';

interface Props {
  className?: string;
}

export const CartButton: React.FC<Props> = ({ className }) => {
  return (
    <Button size="lg" className={cn('flex items-center gap-1', className)}>
      <ShoppingCart size={16} />
      Корзина 0
    </Button>
  );
};
