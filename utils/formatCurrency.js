export default function formatCurrency(amount) {
  if (typeof amount !== "number") return amount;
  return `$${amount.toFixed(2)}`;
}
