'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';

import { cn } from 'cn';
import { useClickAway, useDebounce } from 'react-use';
import { Api } from '@/services/api-client';

import { Product } from '@/services/products';

import { Search, X } from 'lucide-react';
import { Input, Skeleton } from '@/components/ui';
import Image from 'next/image';

interface Props {
  limit?: number;
  className?: string;
}

export const SearchInput: React.FC<Props> = ({ className, limit = 5 }) => {
  const [focused, setFocused] = React.useState(false);
  const [searchValue, setSearchValue] = React.useState('');
  const [products, setProducts] = React.useState<Product[]>([]);

  const ref = React.useRef(null);

  useClickAway(ref, () => {
    setFocused(false);
  });

  useDebounce(
    () => {
      Api.products
        .search(searchValue)
        .then((items) => setProducts(items))
        .catch((error) => console.log(error));
    },
    300,
    [searchValue],
  );

  const skeletons = [...Array(limit)].map((_, index) => (
    <Skeleton key={index} className="h-8 w-full rounded-xl mb-1" />
  ));

  return (
    <>
      {focused && <div className="fixed top-0 left-0 bottom-0 right-0 bg-black/50 z-30"></div>}

      <div
        ref={ref}
        className={cn('relative flex justify-between flex-1 h-11 rounded-2xl z-30', className)}>
        <Search size={16} className="absolute top-1/2 translate-y-[-50%] left-3 h-5 w-5" />
        <Input
          className="rounded-2xl outline-none w-full h-full bg-white pl-11"
          type="text"
          placeholder="Найти..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          onFocus={() => setFocused(true)}
        />
        {!!searchValue && (
          <X
            size={16}
            onClick={() => setSearchValue('')}
            className="absolute top-1/2 -translate-y-1/2 right-3 cursor-pointer"
          />
        )}

        <div
          className={cn(
            'absolute w-full bg-white dark:bg-[#141415] rounded-xl py-2 top-14 shadow-md transition-all duration-200 invisible opacity-0 z-30',
            focused && 'visible opacity-100 top-12',
          )}>
          {products.length > 0 ? (
            products.slice(0, limit).map((product) => (
              <Link
                key={product.id}
                className="flex items-center gap-3 px-3 py-2 cursor-pointer hover:bg-primary/10"
                href={`/product/${product.slug}`}
                onClick={() => {
                  setSearchValue('');
                  setFocused(false);
                }}>
                <Image
                  src={product.imageUrl}
                  width={32}
                  height={32}
                  alt={product.name}
                  className="rounded-sm h-8 w-8"
                />
                <span>{product.name}</span>
              </Link>
            ))
          ) : (
            <div className="gap-3 px-3 py-2">Такого товара нет</div>
          )}
        </div>
      </div>
    </>
  );
};
