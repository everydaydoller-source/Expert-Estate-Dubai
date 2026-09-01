import React, { createContext, useContext, useState } from 'react';

export type Currency = 'AED' | 'USD' | 'EUR' | 'GBP' | 'INR' | 'SAR';

interface CurrencyContextType {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  formatPrice: (amountInAED: number) => string;
  rates: Record<Currency, number>;
}

const RATES: Record<Currency, number> = {
  AED: 1,
  USD: 0.272,
  EUR: 0.252,
  GBP: 0.215,
  INR: 23.10,
  SAR: 1.02
};

const SYMBOLS: Record<Currency, string> = {
  AED: 'AED',
  USD: '$',
  EUR: '€',
  GBP: '£',
  INR: '₹',
  SAR: 'SAR'
};

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currency, setCurrency] = useState<Currency>('AED');

  const formatPrice = (amountInAED: number): string => {
    if (!amountInAED || isNaN(amountInAED)) return 'Price on Request';
    const rate = RATES[currency] || 1;
    const converted = amountInAED * rate;
    const symbol = SYMBOLS[currency];

    if (converted >= 1_000_000) {
      const millions = (converted / 1_000_000).toFixed(2);
      return currency === 'AED' ? `AED ${millions}M` : `${symbol}${millions}M`;
    }

    if (converted >= 1_000) {
      const thousands = (converted / 1_000).toFixed(0);
      return currency === 'AED' ? `AED ${thousands}K` : `${symbol}${thousands}K`;
    }

    return `${symbol} ${converted.toLocaleString()}`;
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, formatPrice, rates: RATES }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};
