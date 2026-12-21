'use client';

import React from 'react';
import Link from 'next/link';
import { useCartStore } from '@/app/store/cart';
import { cn } from 'cn';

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
import { CartEmpty } from '@/components/shared';
import toast from 'react-hot-toast';

import { ArrowRight, LoaderCircle } from 'lucide-react';

interface Props {
  children: React.ReactElement;
  className?: string;
}

export const CartDrawer: React.FC<Props> = ({ children }) => {
  const items = useCartStore((state) => state.items);
  const cartLoading = useCartStore((state) => state.loading);
  const totalAmount = useCartStore((state) => state.totalAmount);
  const fetchCartItems = useCartStore((state) => state.fetchCartItems);
  const updateItemQuantity = useCartStore((state) => state.updateItemQuantity);
  const deleteCartItem = useCartStore((state) => state.deleteCartItem);

  React.useEffect(() => {
    fetchCartItems();
  }, []);

  const onClickCountButton = (id: number, quantity: number, type: 'plus' | 'minus') => {
    const newQuantity = type === 'plus' ? quantity + 1 : quantity - 1;
    updateItemQuantity(id, newQuantity);
  };

  const handleDeleteCartItem = async (id: number, name: string = '') => {
    try {
      await deleteCartItem(id);
      toast.success(`Товар ${name} удален из корзины`);
    } catch {
      toast.error(`Не удалось удалить товар ${name} из корзины`);
    }
  };

  return (
    <Sheet>
      <SheetTrigger render={children} />
      <SheetContent className="flex flex-col justify-between pb-0">
        {items.length === 0 ? (
          <CartEmpty />
        ) : (
          <>
            <SheetHeader>
              <SheetTitle>
                В корзине <span className="font-bold">{items.length} товара</span>
              </SheetTitle>
            </SheetHeader>

            <div className="mt-2 flex-1 overflow-auto">
              {items.map((cartItem) => (
                <CartDrawerItem
                  key={cartItem.id}
                  name={cartItem.name}
                  shortDescription={cartItem.shortDescription}
                  imageUrl={cartItem.imageUrl}
                  price={cartItem.price}
                  quantity={cartItem.quantity}
                  disabled={cartItem.disabled}
                  onClickCountButton={(type) =>
                    onClickCountButton(cartItem.id, cartItem.quantity, type)
                  }
                  onDeleteCartItem={() => handleDeleteCartItem(cartItem.id, cartItem.name)}
                />
              ))}
            </div>

            <SheetFooter className="bg-[#f4f4f6] dark:bg-[#2e2e2e]">
              <div className="w-full">
                <div className="flex mb-4">
                  <span className="flex flex-1 text-lg">
                    Итого
                    <div className="flex-1 border-b border-y-border relative -top-1 mx-2" />
                  </span>

                  <span className="font-bold text-lg">{totalAmount} ₽</span>
                </div>
              </div>

              <Link href="/checkout" type="submit" className="w-full h-12 text-base">
                <div
                  className={cn(
                    'flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-3 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/80',
                    cartLoading && 'bg-custom-disable hover:bg-custom-disable',
                  )}>
                  {cartLoading ? (
                    <LoaderCircle className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      Оформить заказ <ArrowRight className="w-5 ml-2" />
                    </>
                  )}
                </div>
              </Link>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};
