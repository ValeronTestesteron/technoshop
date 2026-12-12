import type { Models } from '@/prisma/contract';
import type { Scalars } from '@prisma/orm-postgres/contract-types';

export type Product = Scalars<Models.public_Product>;
export type Category = Scalars<Models.public_Category>;
export type Cart = Scalars<Models.public_Cart>;
export type CartItem = Scalars<Models.public_CartItem>;
