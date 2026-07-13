// Small helper functions used across the app to format numbers nicely.

// Format a number as USD currency, e.g. 1234.5 -> "$1,234.50"
export const formatPrice = (value) => {
  if (value === null || value === undefined) return "N/A";
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: value < 1 ? 4 : 2,
    maximumFractionDigits: value < 1 ? 6 : 2,
  });
};

// Format big numbers with commas, e.g. 1234567 -> "1,234,567"
export const formatNumber = (value) => {
  if (value === null || value === undefined) return "N/A";
  return value.toLocaleString("en-US");
};

// Shorten huge numbers, e.g. 1234567890 -> "$1.23B"
export const formatCompact = (value) => {
  if (value === null || value === undefined) return "N/A";
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 2,
  });
};

// Format a percentage, e.g. 3.456 -> "3.46%"
export const formatPercent = (value) => {
  if (value === null || value === undefined) return "N/A";
  return `${value.toFixed(2)}%`;
};
