// Presentation only: -430 becomes "-$430" instead of "$-430".
export const money = (n) => {
  const sign = n < 0 ? "-" : "";
  return `${sign}$${Math.abs(n).toFixed(2)}`;
}