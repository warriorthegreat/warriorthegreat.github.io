export const currencies = { USD: '美元', HKD: '港幣', TWD: '台幣', JPY: '日圓' } as const;
export type Code = keyof typeof currencies;
export type Rates = Record<string, number>;
export const codes = Object.keys(currencies) as Code[];

// 無法取得即時匯率時使用的預設值
export const fallback: Rates = {
  'USD-HKD': 7.78, 'USD-TWD': 32.5, 'USD-JPY': 154.2, 'HKD-TWD': 4.18, 'HKD-JPY': 19.82, 'TWD-JPY': 4.74,
};

export const pairKey = (a: Code, b: Code) => (codes.indexOf(a) < codes.indexOf(b) ? `${a}-${b}` : `${b}-${a}`);

export function getRate(rates: Rates, from: Code, to: Code) {
  if (from === to) return 1;
  const value = rates[pairKey(from, to)] || 0;
  return pairKey(from, to) === `${from}-${to}` ? value : value ? 1 / value : 0;
}

export function getRoutes(rates: Rates, amount: number, from: Code, to: Code, fee: number) {
  const keep = (100 - fee) / 100;
  const middle = codes.filter((c) => c !== from && c !== to);
  return [
    { path: [from, to], result: amount * getRate(rates, from, to) * keep },
    ...middle.map((m) => ({
      path: [from, m, to],
      result: amount * getRate(rates, from, m) * keep * getRate(rates, m, to) * keep,
    })),
  ].sort((a, b) => b.result - a.result || a.path.length - b.path.length);
}
