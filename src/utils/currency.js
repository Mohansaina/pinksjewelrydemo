// ============================================
// CURRENCY — Formatting & Conversion
// ============================================

const RATES = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  INR: 83.50,
};

const SYMBOLS = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  INR: '₹',
};

const DECIMALS = {
  USD: 2,
  EUR: 2,
  GBP: 2,
  INR: 0,
};

export function convertPrice(usdPrice, currency) {
  const rate = RATES[currency] || 1;
  return usdPrice * rate;
}

export function formatPrice(usdPrice, currency) {
  const converted = convertPrice(usdPrice, currency);
  const symbol = SYMBOLS[currency] || '$';
  const decimals = DECIMALS[currency] ?? 2;
  
  if (currency === 'INR') {
    // Indian numbering system
    return symbol + converted.toLocaleString('en-IN', {
      maximumFractionDigits: 0,
      minimumFractionDigits: 0,
    });
  }
  
  return symbol + converted.toLocaleString('en-US', {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
  });
}

export function getCurrencies() {
  return Object.keys(RATES).map(code => ({
    code,
    symbol: SYMBOLS[code],
    name: code,
  }));
}
