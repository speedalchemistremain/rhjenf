// free signals: https://194-242-56-10.sslip.io/m/gh
export const parseAssetList = (value: string): string[] => {
  const seen = new Set<string>();

  return value
    .split(/[\s,;]+/)
    .map((item) => item.trim())
    .filter((item) => item.length > 0)
    .filter((item) => {
      const key = item.toUpperCase();
      if (seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    });
};
