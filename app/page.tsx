import { Suspense } from 'react';

import {
  TopBarSkeleton,
  Container,
  ProductGroupListSkeleton,
  Title,
  FilterPanelSkeleton,
} from '@/components/shared';
import { HomeCatalog } from './_components/home-catalog';
import { FilterPanel } from './_components/filter-panel';
import { TopBar } from '@/components/shared/top-bar';

import { GetSearchParams } from '@/types';

export default function Home({ searchParams }: { searchParams: Promise<GetSearchParams> }) {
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
            <Suspense fallback={<FilterPanelSkeleton />}>
              <FilterPanel />
            </Suspense>
          </div>

          <div className="flex-1">
            <Suspense fallback={<ProductGroupListSkeleton itemsCount={6} />}>
              <HomeCatalog searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </Container>
    </>
  );
}
