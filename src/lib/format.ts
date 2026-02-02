/**
 * Format a large number into a human-readable string with suffix.
 * e.g., 694200000000000 → "694.2T"
 */
export const formatSupply = (supply: number): string => {
  if (supply >= 1e15) return (supply / 1e15).toFixed(1) + "Q";
  if (supply >= 1e12) return (supply / 1e12).toFixed(1) + "T";
  if (supply >= 1e9) return (supply / 1e9).toFixed(1) + "B";
  if (supply >= 1e6) return (supply / 1e6).toFixed(1) + "M";
  if (supply >= 1e3) return (supply / 1e3).toFixed(1) + "K";
  return supply.toString();
};

/**
 * Truncate an asset ID for display. Shows first and last N chars.
 */
export const truncateId = (id: string, chars: number = 6): string => {
  if (id.length <= chars * 2 + 3) return id;
  return `${id.slice(0, chars)}...${id.slice(-chars)}`;
};
