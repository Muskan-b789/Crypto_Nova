
export const formatPrice = (value) => {
  if (value === null || value === undefined) return "N/A";
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: value < 1 ? 4 : 2,
    maximumFractionDigits: value < 1 ? 6 : 2,
  });
};


export const formatNumber = (value) => {
  if (value === null || value === undefined) return "N/A";
  return value.toLocaleString("en-US");
};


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
