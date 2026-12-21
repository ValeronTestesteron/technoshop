import React from 'react';

import Image from 'next/image';
import { Title } from '@/components/shared';

interface Props {
  className?: string;
}

export const CartEmpty: React.FC<Props> = ({ className }) => {
  return (
    <div className="flex flex-col h-full items-center justify-center p-4">
      <Image width={120} height={120} src="/assets/empty-box.png" alt="" />
      <Title size="sm" text="Корзина пустая" className="text-center font-bold my-2" />
      <p className="text-center text-neutral-500 mb-2">
        Добавьте хотя бы однин товар, чтобы совершить заказ
      </p>
    </div>
  );
};
