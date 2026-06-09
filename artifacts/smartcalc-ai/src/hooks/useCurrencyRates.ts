import { useState, useCallback, useEffect } from 'react';

export const DEFAULT_RATES: Record<string, number> = {
  USD: 1, EUR: 0.92, GBP: 0.79, INR: 83.5, JPY: 149.5, 
  AUD: 1.53, CAD: 1.36, CHF: 0.90, CNY: 7.24, SGD: 1.34, 
  AED: 3.67, BTC: 0.0000152
};

export function useCurrencyRates() {
  const [rates, setRates] = useState<Record<string, number>>(() => {
    try {
      const stored = localStorage.getItem('smartcalc_rates');
      return stored ? JSON.parse(stored) : DEFAULT_RATES;
    } catch (e) {
      return DEFAULT_RATES;
    }
  });

  useEffect(() => {
    localStorage.setItem('smartcalc_rates', JSON.stringify(rates));
  }, [rates]);

  const updateRate = useCallback((currency: string, rate: number) => {
    setRates(prev => ({ ...prev, [currency]: rate }));
  }, []);

  const resetRates = useCallback(() => {
    setRates(DEFAULT_RATES);
  }, []);

  return { rates, updateRate, resetRates };
}
