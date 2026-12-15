'use client';

import React from 'react';
import { useIntersection } from 'react-use';
import { useCategoryStore } from '@/app/store/category';

import { ProductCard } from './product-card';
import { Title } from './title';

import { Product } from '@/types/prisma';

type ProductType = Pick<
  Product,
  'id' | 'shortDescription' | 'brand' | 'imageUrl' | 'name' | 'price' | 'slug'
>;

interface Props {
  title: string;
  items: ProductType[];
  categoryId: number;
  sectionId?: string;
  className?: string;
  listClassName?: string;
}

export const ProductsGroupList: React.FC<Props> = ({
  title,
  items,
  listClassName,
  categoryId,
  sectionId,
  className,
}) => {
  const setActiveCategoryId = useCategoryStore((state) => state.setActiveId);
  const intersectionRef = React.useRef<HTMLDivElement>(null);
  const intersection = useIntersection(intersectionRef as React.RefObject<HTMLDivElement>, {
    threshold: 0.4,
  });

  React.useEffect(() => {
    if (intersection?.isIntersecting) setActiveCategoryId(categoryId);
  }, [intersection]);

  return (
    <div ref={intersectionRef} className={className} id={sectionId}>
      <Title text={title} size="md" className="font-extrabold mb-5" />

      <div className="grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:gap-8">
        {items.map((item) => (
          <ProductCard
            key={item.id}
            id={item.id}
            name={item.name}
            slug={item.slug}
            shortDescription={item.shortDescription}
            price={item.price}
            imageUrl={item.imageUrl}
          />
        ))}
      </div>
    </div>
  );
};
