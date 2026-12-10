import React from 'react';
import Link from 'next/link';

import {
  Sheet,
  SheetContent,
  SheetClose,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from '@/components/ui/sheet';
import { CartDrawerItem } from './cart-drawer-item';

import { ArrowRight } from 'lucide-react';

interface Props {
  children: React.ReactElement;
  className?: string;
}

export const CartDrawer: React.FC<Props> = ({ children }) => {
  return (
    <Sheet>
      <SheetTrigger render={children} />
      <SheetContent className="flex flex-col justify-between pb-0">
        <SheetHeader>
          <SheetTitle>
            В корзине <span className="font-bold">3 товара</span>
          </SheetTitle>
        </SheetHeader>

        <CartDrawerItem />
        <CartDrawerItem />

        <SheetFooter className="bg-[#f4f4f6] dark:bg-[#2e2e2e]">
          <div className="w-full">
            <div className="flex mb-4">
              <span className="flex flex-1 text-lg">
                Итого
                <div className="flex-1 border-b border-y-border relative -top-1 mx-2" />
              </span>

              <span className="font-bold text-lg">1000</span>
            </div>
          </div>

          <Link href="/checkout" type="submit" className="w-full h-12 text-base">
            <div className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-3 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/80">
              Оформить заказ
              <ArrowRight className="w-5 ml-2" />
            </div>
          </Link>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
