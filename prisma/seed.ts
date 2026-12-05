import { db } from './db';

const categories = [
  { name: 'Процессоры' },
  { name: 'Материнские платы' },
  { name: 'Видеокарты' },
  { name: 'Оперативная память' },
  { name: 'Накопители' },
  { name: 'Мониторы' },
];

const products = [
  {
    name: 'AMD Ryzen 7 5700X OEM',
    imageUrl: '/assets/cd544c1a7746cb99b220d5c90b1a2107a94a08112077e6015d2040a83afae4c5.jpg.webp',
    categoryId: 1,
  },
  {
    name: 'AMD Ryzen 7 7800X3D OEM',
    imageUrl: '/assets/cd544c1a7746cb99b220d5c90b1a2107a94a08112077e6015d2040a83afae4c5.jpg.webp',
    categoryId: 1,
  },
  {
    name: 'NVIDIA GeForce RTX 4060',
    imageUrl: '/assets/cd544c1a7746cb99b220d5c90b1a2107a94a08112077e6015d2040a83afae4c5.jpg.webp',
    categoryId: 3,
  },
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
  for (const category of categories) {
    await db.orm.public.Category.create({ name: category.name });
  }

  const createdProducts = [];
  for (const product of products) {
    createdProducts.push(await db.orm.public.Product.create(product));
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
  try {
    await down();
    await up();
  } catch (error) {
    console.error('Ошибка seed:', error);
    process.exitCode = 1;
  } finally {
    await db.close();
  }
}

void main();
