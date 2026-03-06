export function formatPrice(price: number) {
  return new Intl.NumberFormat("ro-MD", {
    style: "currency",
    currency: "lei",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}
