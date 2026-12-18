
const USD_TO_RWF = 1450;

export function convertCurrency(amount, currency) {
  if (currency === "USD") {
    return amount / USD_TO_RWF;
  }

  return amount;
}

export function formatCurrency(amount, currency = "RWF") {
  const convertedAmount = convertCurrency(amount, currency);

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: currency === "USD" ? 2 : 0,
  }).format(convertedAmount);
}
