import { Container, Filter, Title, TopBar, ProductsGroupList } from '@/components/shared';
import { db } from '@/prisma/db';
import { connection } from 'next/server';

export default async function Home() {
  await connection();
  const categories = await db.orm.public.Category.select('id', 'name', 'slug')
    .include('products', (queryProduct) =>
      queryProduct
        .select('id', 'name', 'slug', 'shortDescription', 'brand', 'imageUrl', 'price')
        .limit(6),
    )
    .all();

  return (
    <>
      <Container>
        <Title size="xl" className="font-bold" text="Категории" />
      </Container>
      <TopBar categories={categories} className="bg-background" />

      <Container className="mt-12 pb-10">
        <div className="flex gap-[50px]">
          <div className="w-[280px]">
            <Filter />
          </div>

          <div className="flex-1">
            {categories &&
              categories.map((category) => (
                <ProductsGroupList
                  className="mb-12"
                  key={category.id}
                  title={category.name}
                  sectionId={category.slug}
                  categoryId={category.id}
                  items={category.products}
                />
              ))}
          </div>
        </div>
      </Container>
    </>
  );
}
