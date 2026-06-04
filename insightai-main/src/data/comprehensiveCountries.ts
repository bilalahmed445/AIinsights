import { Country } from './countries';

// Comprehensive dataset with more countries from each continent
export const comprehensiveCountries: Country[] = [
  // Africa - Major Countries
  {
    id: 'NG', name: 'Nigeria', code: 'NG', continent: 'Africa',
    location: 'West Africa, Gulf of Guinea', population: 218541212, gdp: '$440.8B',
    resources: [
      { name: 'Oil', extracted: 85, beneficiary: 'NNPC (55%), Shell (20%), Chevron (15%)' },
      { name: 'Natural Gas', extracted: 70, beneficiary: 'Government (60%), International Partners (40%)' }
    ],
    wealthiest: [
      { name: 'Aliko Dangote', wealth: '$13.5B', source: 'Cement, Sugar, Flour', offshore: 'Dubai, London' }
    ],
    stats: { health: 46, education: 62, economy: 52, technology: 38 },
    developmentLevel: 'Lower-Middle',
    challenges: ['Security issues', 'Infrastructure deficit', 'Corruption'],
    opportunities: ['Large market', 'Oil revenues', 'Tech hub potential']
  },
  {
    id: 'ZA', name: 'South Africa', code: 'ZA', continent: 'Africa',
    location: 'Southern Africa, Two Oceans', population: 59308690, gdp: '$419.0B',
    resources: [
      { name: 'Gold', extracted: 60, beneficiary: 'AngloGold (30%), Harmony (25%)' },
      { name: 'Platinum', extracted: 75, beneficiary: 'Anglo American (40%), Impala (30%)' }
    ],
    wealthiest: [
      { name: 'Nicky Oppenheimer', wealth: '$8.4B', source: 'Diamonds, Mining', offshore: 'Switzerland' }
    ],
    stats: { health: 58, education: 75, economy: 65, technology: 68 },
    developmentLevel: 'Upper-Middle',
    challenges: ['Inequality', 'Unemployment', 'Crime'],
    opportunities: ['Financial hub', 'Mining expertise', 'Renewable energy']
  },
  {
    id: 'EG', name: 'Egypt', code: 'EG', continent: 'Africa',
    location: 'Northeast Africa, Mediterranean', population: 102334404, gdp: '$469.4B',
    resources: [
      { name: 'Natural Gas', extracted: 80, beneficiary: 'Government (70%), Eni (15%)' },
      { name: 'Oil', extracted: 65, beneficiary: 'EGPC (60%), Foreign Partners (40%)' }
    ],
    wealthiest: [
      { name: 'Nassef Sawiris', wealth: '$7.4B', source: 'Construction, Chemicals', offshore: 'Netherlands' }
    ],
    stats: { health: 62, education: 68, economy: 58, technology: 45 },
    developmentLevel: 'Lower-Middle',
    challenges: ['Economic reform', 'Population growth', 'Water scarcity'],
    opportunities: ['Suez Canal', 'Tourism', 'Regional trade hub']
  },
  // Asia - Major Countries
  {
    id: 'JP', name: 'Japan', code: 'JP', continent: 'Asia',
    location: 'East Asia, Pacific Islands', population: 125836021, gdp: '$4.94T',
    resources: [
      { name: 'Fish', extracted: 55, beneficiary: 'Local Fishing Industry (80%)' },
      { name: 'Rare Minerals', extracted: 30, beneficiary: 'Government (90%)' }
    ],
    wealthiest: [
      { name: 'Tadashi Yanai', wealth: '$42.3B', source: 'Retail (Uniqlo)', offshore: 'Singapore' }
    ],
    stats: { health: 95, education: 95, economy: 88, technology: 95 },
    developmentLevel: 'High',
    challenges: ['Aging society', 'Natural disasters', 'Energy dependence'],
    opportunities: ['Technology innovation', 'Robotics', 'Green energy']
  },
  {
    id: 'KR', name: 'South Korea', code: 'KR', continent: 'Asia',
    location: 'East Asia, Korean Peninsula', population: 51269185, gdp: '$1.81T',
    resources: [
      { name: 'Coal', extracted: 25, beneficiary: 'KEPCO (70%)' },
      { name: 'Iron Ore', extracted: 15, beneficiary: 'POSCO (60%)' }
    ],
    wealthiest: [
      { name: 'Jay Y. Lee', wealth: '$12.8B', source: 'Samsung Electronics', offshore: 'Singapore' }
    ],
    stats: { health: 88, education: 92, economy: 85, technology: 92 },
    developmentLevel: 'High',
    challenges: ['North Korea tensions', 'Aging population'],
    opportunities: ['Technology exports', 'Cultural influence', 'Green transition']
  },
  // Europe - Major Countries
  {
    id: 'FR', name: 'France', code: 'FR', continent: 'Europe',
    location: 'Western Europe, Atlantic & Mediterranean', population: 65273511, gdp: '$2.94T',
    resources: [
      { name: 'Nuclear Energy', extracted: 90, beneficiary: 'EDF (85%)' },
      { name: 'Wine', extracted: 70, beneficiary: 'Private Vineyards (95%)' }
    ],
    wealthiest: [
      { name: 'Bernard Arnault', wealth: '$211B', source: 'Luxury Goods (LVMH)', offshore: 'Belgium' }
    ],
    stats: { health: 92, education: 88, economy: 82, technology: 85 },
    developmentLevel: 'High',
    challenges: ['Economic competitiveness', 'Social tensions'],
    opportunities: ['Luxury exports', 'Nuclear technology', 'Tourism']
  },
  // Americas - Major Countries  
  {
    id: 'US', name: 'United States', code: 'US', continent: 'North America',
    location: 'North America, Atlantic & Pacific', population: 331002651, gdp: '$25.46T',
    resources: [
      { name: 'Shale Oil', extracted: 85, beneficiary: 'Private Companies (90%)' },
      { name: 'Natural Gas', extracted: 90, beneficiary: 'Private Companies (95%)' }
    ],
    wealthiest: [
      { name: 'Elon Musk', wealth: '$219B', source: 'Tesla, SpaceX', offshore: 'Various' }
    ],
    stats: { health: 82, education: 88, economy: 95, technology: 98 },
    developmentLevel: 'High',
    challenges: ['Income inequality', 'Political polarization'],
    opportunities: ['Technology leadership', 'Innovation ecosystem', 'Energy independence']
  },
  {
    id: 'BR', name: 'Brazil', code: 'BR', continent: 'South America',
    location: 'South America, Atlantic Coast', population: 212559417, gdp: '$2.05T',
    resources: [
      { name: 'Iron Ore', extracted: 80, beneficiary: 'Vale (60%), CSN (20%)' },
      { name: 'Soybeans', extracted: 85, beneficiary: 'Private Farmers (90%)' }
    ],
    wealthiest: [
      { name: 'Jorge Paulo Lemann', wealth: '$15.4B', source: 'Banking, Beverages', offshore: 'Switzerland' }
    ],
    stats: { health: 68, education: 72, economy: 65, technology: 58 },
    developmentLevel: 'Upper-Middle',
    challenges: ['Deforestation', 'Income inequality', 'Political instability'],
    opportunities: ['Agricultural exports', 'Renewable energy', 'Regional leadership']
  }
];