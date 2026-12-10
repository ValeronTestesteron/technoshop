import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import { cn } from 'cn';

import { Title } from './title';
import { Button } from '@/components/ui';

interface Props {
  name: string;
  slug: string;
  shortDescription: string;
  price: number;
  imageUrl: string;
  className?: string;
}

export const ProductCard: React.FC<Props> = ({
  slug,
  name,
  shortDescription,
  price,
  imageUrl,
  className,
}) => {
  return (
    <div className={cn('flex h-full min-w-0 flex-col', className)}>
      <Link href={`/product/${slug}`} className="flex h-full flex-col">
        <div className="relative flex justify-center rounded-lg w-full h-[300px] ">
          <Image src={imageUrl} sizes="(max-width: 768px) 100vw, 300px" fill alt="" />
        </div>
        <Title text={name} size="sm" className="mb-1 mt-3 font-bold" />
        <p className="text-sm max-h-10 overflow-hidden text-sm leading-5 text-muted-foreground">
          {shortDescription}
        </p>
        <div className="flex justify-between items-center mt-auto pt-5">
          <div className="text-2xl font-bold">{price} ₽</div>
          <Button size="lg">Купить</Button>
        </div>
      </Link>
    </div>
  );
};
