export function formatCurrency(value) {
  const numericValue = Number(value) || 0;
  return new Intl.NumberFormat("es-AR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(numericValue);
}