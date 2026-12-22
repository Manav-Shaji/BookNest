export function calculateCartTotals(cart) {
  return {
    distinctItems: cart.length,
    totalItems: cart.reduce(
      (total, item) => total + Number(item.quantity || 0),
      0,
    ),
    subtotal: cart.reduce(
      (total, item) =>
        total + Number(item.price || 0) * Number(item.quantity || 0),
      0,
    ),
  };
}
