type CartItemWithPrice = {
  quantity: number;
  productItem: { price: number } | null;
};

export const calcCartTotalPrice = (items: CartItemWithPrice[]): number => {
  return items.reduce((sum, item) => sum + (item.productItem?.price ?? 0) * item.quantity, 0);
};
