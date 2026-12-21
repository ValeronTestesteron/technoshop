import React from 'react';
import { cn } from 'cn';

import { Trash2Icon } from 'lucide-react';
import { CountButton } from '@/components/shared';

interface Props {
  name: string;
  shortDescription: string;
  imageUrl: string;
  price: number;
  quantity: number;
  className?: string;
  disabled?: boolean;
  onClickCountButton?: (type: 'plus' | 'minus') => void;
  onDeleteCartItem?: () => void;
}

export const CartDrawerItem: React.FC<Props> = ({
  name,
  shortDescription,
  imageUrl,
  quantity,
  price,
  disabled,
  onClickCountButton,
  onDeleteCartItem,
  className,
}) => {
  return (
    <div
      className={cn(
        'flex bg-[#f4f4f6] dark:bg-[#2e2e2e] p-5 gap-6 mb-2',
        disabled && 'opacity-50 pointer-events-none',
        className,
      )}>
      <img className="w-[60px] h-[60px]" src={imageUrl} />
      <div className="relative flex-1">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold flex-1 leading-6">{name}</h2>
        </div>
        <p className="text-xs text-gray-400 w-[90%]">{shortDescription}</p>

        <Trash2Icon
          className="absolute right-0 top-0 text-gray-400 cursor-pointer hover:text-gray-600"
          onClick={onDeleteCartItem}
          size={16}
        />

        <hr className="my-3 border-y-border" />

        <div className="flex items-center justify-between">
          <CountButton onClick={onClickCountButton} value={quantity} />

          <div className="flex items-center gap-3">
            <h2 className="font-bold text-lg">{price * quantity} ₽</h2>
          </div>
        </div>
      </div>
    </div>
  );
};
