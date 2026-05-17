// ============================================
// OPTIONS — Product Configuration Enumerations
// ============================================

export const METALS = [
  { id: 'sterling-silver', name: '925 Sterling Silver', shortName: 'Silver' },
  { id: 'black-oxidized', name: 'Black Oxidized Silver', shortName: 'Black Silver' },
  { id: '14k-gold', name: '14K Solid Gold', shortName: '14K Gold' },
  { id: '18k-gold', name: '18K Solid Gold', shortName: '18K Gold' },
  { id: 'platinum', name: 'Platinum', shortName: 'Platinum', requestOnly: true },
];

export const GOLD_COLORS = [
  { id: 'rose-gold', name: 'Rose Gold', swatch: 'swatch--rose-gold' },
  { id: 'yellow-gold', name: 'Yellow Gold', swatch: 'swatch--yellow-gold' },
  { id: 'white-gold', name: 'White Gold', swatch: 'swatch--white-gold' },
];

export const STONES = [
  { id: 'lab-diamond', name: 'Premium Lab-Grown Diamond', grading: 'E-F Color, VS1-VS2 Clarity' },
  { id: 'black-diamond', name: 'Natural Black Diamond', grading: null },
  { id: 'raw-diamond', name: 'Raw Uncut Rough Diamond', grading: null },
  { id: 'zambian-emerald', name: 'Zambian Emerald', grading: null },
  { id: 'champagne-diamond', name: 'Champagne Lab Diamond', grading: 'Fancy Color' },
  { id: 'salt-pepper', name: 'Salt & Pepper Diamond', grading: 'Unique Inclusions' },
  { id: 'royal-blue', name: 'Royal Blue Lab Diamond', grading: 'Fancy Color' },
  { id: 'saffron-green', name: 'Saffron Green Lab Diamond', grading: 'Fancy Color' },
  { id: 'soft-pink', name: 'Soft Pink Lab Diamond', grading: 'Fancy Color' },
];

export const SHAPES = [
  { id: 'round', name: 'Round Brilliant' },
  { id: 'cushion', name: 'Cushion' },
  { id: 'oval', name: 'Oval' },
  { id: 'pear', name: 'Pear' },
  { id: 'marquise', name: 'Marquise' },
  { id: 'princess', name: 'Princess Cut' },
  { id: 'trillion', name: 'Trillion' },
  { id: 'heart', name: 'Heart' },
  { id: 'rose-cut', name: 'Rose Cut' },
  { id: 'raw-shard', name: 'Raw Organic Shard' },
];

export const RING_SIZES = [];
for (let size = 3; size <= 13; size += 0.25) {
  RING_SIZES.push({ id: `us-${size}`, name: `US ${size}`, value: size });
}

export const EARRING_CLOSURES = [
  { id: 'push-back', name: 'Push-Back (Standard)' },
  { id: 'screw-back', name: 'Screw-Back Post' },
];

export const CARAT_WEIGHTS_RING = [
  { id: '0.50', name: '0.50 CT', value: 0.50 },
  { id: '0.75', name: '0.75 CT', value: 0.75 },
  { id: '1.00', name: '1.00 CT', value: 1.00 },
  { id: '1.50', name: '1.50 CT', value: 1.50 },
  { id: '2.00', name: '2.00 CT', value: 2.00 },
  { id: '2.50', name: '2.50 CT', value: 2.50 },
  { id: '3.00', name: '3.00 CT', value: 3.00 },
  { id: '4.00', name: '4.00 CT', value: 4.00 },
  { id: '5.00', name: '5.00 CT', value: 5.00 },
];

export const CARAT_WEIGHTS_EARRING = [
  { id: '0.10', name: '0.10 CTW', value: 0.10 },
  { id: '0.25', name: '0.25 CTW', value: 0.25 },
  { id: '0.50', name: '0.50 CTW', value: 0.50 },
  { id: '0.75', name: '0.75 CTW', value: 0.75 },
  { id: '1.00', name: '1.00 CTW', value: 1.00 },
  { id: '1.50', name: '1.50 CTW', value: 1.50 },
  { id: '2.00', name: '2.00 CTW', value: 2.00 },
  { id: '3.00', name: '3.00 CTW', value: 3.00 },
  { id: '5.00', name: '5.00 CTW', value: 5.00 },
];

export const BUDGET_TIERS = [
  { id: 'under-500', name: 'Under $500' },
  { id: '500-1500', name: '$500 – $1,500' },
  { id: '1500-3000', name: '$1,500 – $3,000' },
  { id: '3000-5000', name: '$3,000 – $5,000' },
  { id: '5000-plus', name: '$5,000+' },
];
