export function isValid(raw) {
  const n = Number(raw);
  return raw !== "" && Number.isInteger(n) && n >= 1 && n <= 10;
}

export function finalPrice(item, quantity) {
  const subtotal = item.amount * quantity;
  return subtotal >= 50 ? subtotal * 0.9 : subtotal;
}
