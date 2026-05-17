// ============================================
// PRICING MATRIX — Dynamic Price Calculator
// ============================================

// Base multipliers by metal type
const METAL_MULTIPLIERS = {
  'sterling-silver': 1.0,
  'black-oxidized': 1.15,
  '14k-gold': 3.5,
  '18k-gold': 4.8,
  'platinum': null, // Request quote
};

// Stone multipliers
const STONE_MULTIPLIERS = {
  'lab-diamond': 1.0,
  'black-diamond': 1.3,
  'raw-diamond': 0.8,
  'zambian-emerald': 1.5,
  'champagne-diamond': 1.2,
  'salt-pepper': 1.15,
  'royal-blue': 1.25,
  'saffron-green': 1.2,
  'soft-pink': 1.25,
};

// Carat weight pricing (exponential-ish curve, price per carat)
const CARAT_PRICE_PER_CT = {
  0.10: 180,
  0.25: 220,
  0.50: 320,
  0.75: 480,
  1.00: 680,
  1.50: 950,
  2.00: 1400,
  2.50: 1900,
  3.00: 2500,
  4.00: 3600,
  5.00: 5000,
};

/**
 * Calculate the total price for a product with given configuration.
 * @param {number} basePrice - The base price in USD (for silver, lab diamond, 0.50ct)
 * @param {string} metalId - Metal type ID
 * @param {string} stoneId - Stone type ID
 * @param {number} caratValue - Carat weight value
 * @returns {{ price: number|null, isQuoteOnly: boolean }}
 */
export function calculatePrice(basePrice, metalId, stoneId, caratValue) {
  const metalMult = METAL_MULTIPLIERS[metalId];
  
  // Platinum is quote-only
  if (metalMult === null) {
    return { price: null, isQuoteOnly: true };
  }
  
  const stoneMult = STONE_MULTIPLIERS[stoneId] || 1.0;
  
  // Find carat price tier
  const caratKeys = Object.keys(CARAT_PRICE_PER_CT).map(Number).sort((a, b) => a - b);
  let caratPricePerCt = CARAT_PRICE_PER_CT[0.50]; // default
  for (const key of caratKeys) {
    if (caratValue >= key) {
      caratPricePerCt = CARAT_PRICE_PER_CT[key];
    }
  }
  
  const caratAddon = caratPricePerCt * caratValue;
  const price = (basePrice * metalMult) + (caratAddon * stoneMult);
  
  return { price: Math.round(price), isQuoteOnly: false };
}

/**
 * Get the starting price for a product (cheapest configuration).
 * @param {number} basePrice - Base price in USD
 * @returns {number}
 */
export function getStartingPrice(basePrice) {
  return calculatePrice(basePrice, 'sterling-silver', 'lab-diamond', 0.50).price;
}
