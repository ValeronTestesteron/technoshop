import { Container, Filter, Title, TopBar, ProductsGroupList } from '@/components/shared';
import picture from '../public/assets/cd544c1a7746cb99b220d5c90b1a2107a94a08112077e6015d2040a83afae4c5.jpg.webp';

export default function Home() {
  return (
    <>
      <Container>
        <Title size="xl" className="font-bold" text="Категории" />
      </Container>
      <TopBar className="bg-background" />

      <Container className="mt-12 pb-10">
        <div className="flex gap-[50px]">
          <div className="w-[280px]">
            <Filter />
          </div>

          <div className="flex-1">
            <ProductsGroupList
              className="mb-12"
              title="Процессоры"
              sectionId="processory"
              categoryId={1}
              items={[
                {
                  id: 1,
                  slug: 'amd-ryzen-7-5700x',
                  name: 'AMD Ryzen 7 5700X OEM',
                  price: 15499,
                  imageUrl: picture,
                },
                {
                  id: 2,
                  slug: 'amd-ryzen-7-7800x',
                  name: 'AMD Ryzen 7 7800X3D OEM',
                  price: 25499,
                  imageUrl: picture,
                },
              ]}
            />
            <ProductsGroupList
              title="Материнские платы"
              sectionId="materinskie-platy"
              categoryId={2}
              items={[
                { id: 1, slug: 'gtx-2060', name: 'GTX 2060', price: 25499, imageUrl: picture },
              ]}
            />
          </div>
        </div>
      </Container>
    </>
  );
}
