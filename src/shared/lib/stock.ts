const LIMITED_STOCK_THRESHOLD = 15;

export function isLimitedStock(stockCount: number | null | undefined): boolean {
  return stockCount != null && stockCount <= LIMITED_STOCK_THRESHOLD;
}
