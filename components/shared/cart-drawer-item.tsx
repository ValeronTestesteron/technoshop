import React from 'react';
import { cn } from 'cn';

import { Trash2Icon } from 'lucide-react';
import { CountButton } from '@/components/shared';

interface Props {
  className?: string;
}

export const CartDrawerItem: React.FC<Props> = ({ className }) => {
  return (
    <div className={cn('flex bg-[#f4f4f6] dark:bg-[#2e2e2e] p-5 gap-6', className)}>
      <img className="w-[60px] h-[60px]" src="/assets/images/processor-amd-ryzen-5-5600-oem.webp" />
      <div className="relative flex-1">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold flex-1 leading-6">AMD 2500x</h2>
        </div>
        <p className="text-xs text-gray-400 w-[90%]">
          6 ядер и 12 потоков, оптимальный баланс цены и скорости
        </p>

        <Trash2Icon
          className="absolute right-0 top-0 text-gray-400 cursor-pointer hover:text-gray-600"
          size={16}
        />

        <hr className="my-3 border-y-border" />

        <div className="flex items-center justify-between">
          <CountButton />

          <div className="flex items-center gap-3">
            <h2 className="font-bold text-lg">2000 ₽</h2>
          </div>
        </div>
      </div>
    </div>
  );
};
