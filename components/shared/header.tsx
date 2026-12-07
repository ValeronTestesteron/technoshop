'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

import { cn } from 'cn';

import { Container, SearchInput } from '@/components/shared';
import { Button } from '@/components/ui';
import { Contrast, Heart, ShoppingCart, User } from 'lucide-react';
import { useTheme } from 'next-themes';

interface Props {
  className?: string;
}

export const Header: React.FC<Props> = ({ className }) => {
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
          <Button size="lg" className="flex items-center gap-1">
            <ShoppingCart size={16} />
            Корзина 0
          </Button>
          <Button size="lg" className="flex items-center gap-1">
            <Heart size={16} />
            Избранное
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
