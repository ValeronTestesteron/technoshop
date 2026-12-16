import React from 'react';
import { cn } from 'cn';

import { Button } from '@/components/ui';
import { CartDrawer } from '@/components/shared';

import { LoaderCircle, ShoppingCart } from 'lucide-react';

interface Props {
  totalAmount?: number;
  countItems?: number;
  loading?: boolean;
  className?: string;
}

export const CartButton: React.FC<Props> = ({
  totalAmount = 0,
  countItems = 0,
  loading,
  className,
}) => {
  return (
    <CartDrawer>
      <Button
        disabled={loading}
        size="lg"
        className={cn(
          'flex items-center gap-1',
          loading && 'w-32 bg-custom-disable hover:bg-custom-disable',
          className,
        )}>
        {loading ? (
          <LoaderCircle className="w-5 h-5 animate-spin" />
        ) : (
          <>
            {totalAmount > 0 ? (
              <>
                <span className="pt-[1px]">{totalAmount} ₽</span>
                <div className="h-5 border-r border-y-border mx-1"></div>
                <ShoppingCart size={16} />
                <span className="pt-[1px]">{countItems}</span>
              </>
            ) : (
              <ShoppingCart size={16} />
            )}
          </>
        )}
      </Button>
    </CartDrawer>
  );
};
