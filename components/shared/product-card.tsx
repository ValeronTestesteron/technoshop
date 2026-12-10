import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import { Title } from '@/components/shared';
import { Button } from '@/components/ui';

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
  return (
    <div className={className}>
      <Link href={`/product/${slug}`}>
        <div className="relative flex justify-center rounded-lg w-full h-[300px] aspect-[4/3] ">
          <Image
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            src={imageUrl}
            width={300}
            height={300}
            alt=""
          />
        </div>
        <Title text={name} size="sm" className="mb-1 mt-3 font-bold" />
        <p className="text-sm max-h-10 overflow-hidden text-sm leading-5 text-muted-foreground">
          {shortDescription}
        </p>
        <div className="flex justify-between items-center mt-5">
          <div className="text-2xl font-bold">{price} ₽</div>
          <Button size="lg">Купить</Button>
        </div>
      </Link>
    </div>
  );
};
