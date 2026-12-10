import { db } from './db';
import productsMock from './mockData/products.json';

const categories = [
  { name: 'Процессоры', slug: 'processory' },
  { name: 'Материнские платы', slug: 'materinskie-platy' },
  { name: 'Видеокарты', slug: 'videokarty' },
  { name: 'Оперативная память', slug: 'operativnaya-pamyat' },
  { name: 'Накопители', slug: 'nakopiteli' },
  { name: 'Мониторы', slug: 'monitory' },
];

const users = [
  {
    fullName: 'Администратор',
    email: 'admin@technoshop.local',
    password: 'admin-seed-password',
    role: 'ADMIN' as const,
  },
  {
    fullName: 'Иван Иванов',
    email: 'ivan@technoshop.local',
    password: 'ivan-seed-password',
    role: 'USER' as const,
  },
  {
    fullName: 'Мария Петрова',
    email: 'maria@technoshop.local',
    password: 'maria-seed-password',
    role: 'USER' as const,
  },
];

const carts = [
  {
    userIndex: 1,
    token: 'cart-ivan-0001',
    items: [
      { productIndex: 0, quantity: 1 },
      { productIndex: 1, quantity: 2 },
    ],
  },
  {
    userIndex: 2,
    token: 'cart-maria-0001',
    items: [{ productIndex: 2, quantity: 1 }],
  },
];

export async function down() {
  await db.execute(
    db.raw.sql`
      TRUNCATE TABLE
        "VerificationCode",
        "CartItem",
        "Cart",
        "Order",
        "Product",
        "Category",
        "User"
      RESTART IDENTITY CASCADE
    `
      .affectedCount()
      .build(),
  );
}

export async function up() {
  const categoryIds = new Map<string, number>();
  for (const category of categories) {
    const created = await db.orm.public.Category.create(category);
    categoryIds.set(category.slug, created.id);
  }

  const createdProducts = [];
  for (const product of productsMock) {
    createdProducts.push(
      await db.orm.public.Product.create({
        name: product.name,
        slug: product.slug,
        shortDescription: product.shortDescription,
        description: product.description,
        brand: product.brand,
        price: product.price,
        imageUrl: product.image,
        stock: product.stock,
        categoryId: categoryIds.get(product.category)!,
      }),
    );
  }

  const createdUsers = [];
  for (const user of users) {
    createdUsers.push(await db.orm.public.User.create(user));
  }

  let cartItemsCount = 0;
  for (const cart of carts) {
    const createdCart = await db.orm.public.Cart.create({
      userId: createdUsers[cart.userIndex].id,
      token: cart.token,
    });

    for (const item of cart.items) {
      await db.orm.public.CartItem.create({
        cartId: createdCart.id,
        productItemId: createdProducts[item.productIndex].id,
        quantity: item.quantity,
      });
      cartItemsCount += 1;
    }
  }
}

export async function main() {
  const truncateOnly = process.argv.includes('--truncate');

  try {
    await down();
    if (!truncateOnly) {
      await up();
    }
  } catch (error) {
    console.error('Ошибка seed:', error);
    process.exitCode = 1;
  } finally {
    await db.close();
  }
}

void main();
