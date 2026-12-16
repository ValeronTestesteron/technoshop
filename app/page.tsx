import { Suspense } from 'react';

import {
  TopBarSkeleton,
  Container,
  ProductGroupListSkeleton,
  Title,
} from '@/components/shared';
import { HomeCatalog } from './_components/home-catalog';
import { FilterPanel } from './_components/filter-panel';
import { TopBar } from '@/components/shared/top-bar';

export default function Home() {
  return (
    <>
      <Container>
        <Title size="xl" className="font-bold" text="Категории" />
      </Container>
      <Suspense fallback={<TopBarSkeleton />}>
        <TopBar className="bg-background scroll-mt-*" />
      </Suspense>

      <Container className="mt-12 pb-10">
        <div className="flex gap-[50px]">
          <div className="w-[280px]">
            <Suspense fallback={<TopBarSkeleton />}>
              <FilterPanel />
            </Suspense>
          </div>

          <div className="flex-1">
            <Suspense fallback={<ProductGroupListSkeleton itemsCount={6} />}>
              <HomeCatalog />
            </Suspense>
          </div>
        </div>
      </Container>
    </>
  );
}
