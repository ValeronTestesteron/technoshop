'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

import { cn } from 'cn';
import { useTheme } from 'next-themes';
import { useCartStore } from '@/app/store/cart';

import { CartButton, Container, SearchInput } from '@/components/shared';
import { Button } from '@/components/ui';
import { Contrast, Heart, User } from 'lucide-react';

interface Props {
  className?: string;
}

export const Header: React.FC<Props> = ({ className }) => {
  const totalAmount = useCartStore((state) => state.totalAmount);
  const countItems = useCartStore((state) => state.items);
  const loading = useCartStore((state) => state.loading);
  const { theme, setTheme } = useTheme();

  return (
    <header className={cn('border-b border-b-border mb-10', className)}>
      <Container className="flex item-center justifu-between py-5">
        <Link href="/" className="block">
          <Image
            src="/logo.png"
            alt=""
            className="inline-block"
            width={48}
            height={48}
            loading="eager"
          />
        </Link>

        <div className="mx-10 flex-1">
          <SearchInput />
        </div>

        <div className="flex items-center gap-2">
          <Button size="lg" className="flex items-center gap-1">
            <User size={16} />
            Войти
          </Button>
          <CartButton totalAmount={totalAmount} countItems={countItems.length} loading={loading} />
          <Button size="lg" className="flex items-center gap-1">
            <Heart size={16} />
          </Button>
          <Button
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            variant="ghost"
            className="flex items-center gap-1">
            <Contrast size={20} />
          </Button>
        </div>
      </Container>
    </header>
  );
};
