import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import { cn } from 'cn';

import { Title } from './title';
import { Button } from '@/components/ui';
import { useCartStore } from '@/app/store/cart';

interface Props {
  id: number;
  name: string;
  slug: string;
  shortDescription: string;
  price: number;
  imageUrl: string;
  className?: string;
}

export const ProductCard: React.FC<Props> = ({
  id,
  slug,
  name,
  shortDescription,
  price,
  imageUrl,
  className,
}) => {
  const addProductInCart = useCartStore((state) => state.addCartItem);

  return (
    <div className={cn('flex h-full min-w-0 flex-col', className)}>
      <div className="flex h-full flex-col">
        <Link href={`/product/${slug}`}>
          <div className="relative flex justify-center rounded-lg w-full h-[300px] ">
            <Image src={imageUrl} sizes="(max-width: 768px) 100vw, 300px" fill alt="" />
          </div>
        </Link>
        <Title text={name} size="sm" className="mb-1 mt-3 font-bold" />
        <p className="text-sm max-h-10 overflow-hidden text-sm leading-5 text-muted-foreground">
          {shortDescription}
        </p>
        <div className="flex justify-between items-center mt-auto pt-5">
          <div className="text-2xl font-bold">{price} ₽</div>
          <Button onClick={() => addProductInCart(id)} size="lg">
            Купить
          </Button>
        </div>
      </div>
    </div>
  );
};
