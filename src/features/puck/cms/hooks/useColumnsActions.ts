export function useColumnsActions(_id?: string) {
  return {
    addColumn: () => {},
    removeLastColumn: () => {},
    moveColumnTo: (_from: number, _to: number) => {},
    removeColumnAt: (_index: number) => {},
    setColumnRatios: (_ratios: number[]) => {},
    setGap: (_gap: number) => {},
  };
}
