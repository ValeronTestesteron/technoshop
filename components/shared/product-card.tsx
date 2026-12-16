import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import { cn } from 'cn';
import { useCartStore } from '@/app/store/cart';

import { Title } from './title';
import { Button } from '@/components/ui';
import { LoaderCircle } from 'lucide-react';
import toast from 'react-hot-toast';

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
  const [loadingId, setLoadingId] = React.useState<number | null>(null);

  const handleAddProductInCart = async (id: number) => {
    setLoadingId(id);
    try {
      await addProductInCart(id);
      toast.success(`Товар ${name} добавлен в корзину`);
    } catch {
      toast.error(`Не удалось добавить товар ${name} в корзину`);
    } finally {
      setLoadingId(null);
    }
  };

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
          <Button
            className={cn('w-18', loadingId && 'bg-custom-disable hover:bg-custom-disable')}
            onClick={() => handleAddProductInCart(id)}
            size="lg">
            {loadingId === id ? <LoaderCircle className="w-5 h-5 animate-spin" /> : 'Купить'}
          </Button>
        </div>
      </div>
    </div>
  );
};
