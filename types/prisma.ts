import { Models } from '@/prisma/contract';
import { Scalars } from '@prisma/orm-postgres/contract-types';

export type Product = Scalars<Models.public_Product>;
export type Category = Scalars<Models.public_Category>;
