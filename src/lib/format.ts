export function formatGBP(amount: number, decimals = 0): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}

export function formatUSD(amount: number, decimals = 0): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}

export function formatPercent(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`;
}

export type PayFrequency = "yearly" | "monthly" | "biweekly" | "weekly" | "daily" | "hourly";

export function divideByFrequency(
  yearly: number,
  frequency: PayFrequency,
  hoursPerWeek = 37.5
): number {
  switch (frequency) {
    case "yearly":
      return yearly;
    case "monthly":
      return yearly / 12;
    case "biweekly":
      return yearly / 26;
    case "weekly":
      return yearly / 52;
    case "daily":
      return yearly / 260;
    case "hourly":
      return yearly / (52 * Math.max(1, hoursPerWeek));
  }
}
