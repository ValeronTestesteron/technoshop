import React from 'react';
import { cn } from 'cn';

import { Button } from '@/components/ui';
import { CartDrawer } from '@/components/shared';

import { ShoppingCart } from 'lucide-react';

interface Props {
  cartItemCount?: number;
  className?: string;
}

export const CartButton: React.FC<Props> = ({ cartItemCount, className }) => {
  return (
    <CartDrawer>
      <Button size="lg" className={cn('flex items-center gap-1', className)}>
        <ShoppingCart size={16} />
        Корзина {cartItemCount ?? 0}
      </Button>
    </CartDrawer>
  );
};
