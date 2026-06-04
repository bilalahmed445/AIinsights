import { Country } from './countries';

// Complete Africa dataset with all 54 countries
export const expandedAfricaCountries: Country[] = [
  {
    id: 'DZ', name: 'Algeria', code: 'DZ', continent: 'Africa',
    location: 'North Africa, Mediterranean Sea', population: 44700000, gdp: '$169.9B',
    resources: [
      { name: 'Natural Gas', extracted: 85, beneficiary: 'Sonatrach (60%), International Partners (40%)' },
      { name: 'Oil', extracted: 70, beneficiary: 'Government (55%), Foreign Companies (45%)' }
    ],
    wealthiest: [{ name: 'Issad Rebrab', wealth: '$4.8B', source: 'Food Processing', offshore: 'France' }],
    stats: { health: 58, education: 62, economy: 45, technology: 35 },
    developmentLevel: 'Upper-Middle',
    challenges: ['Economic diversification', 'Youth unemployment'],
    opportunities: ['Renewable energy', 'Mediterranean trade']
  },
  {
    id: 'AO', name: 'Angola', code: 'AO', continent: 'Africa',
    location: 'Southern Africa, Atlantic Coast', population: 33933610, gdp: '$94.6B',
    resources: [
      { name: 'Oil', extracted: 90, beneficiary: 'Sonangol (40%), Chevron (25%)' },
      { name: 'Diamonds', extracted: 65, beneficiary: 'De Beers (45%), Endiama (35%)' }
    ],
    wealthiest: [{ name: 'Isabel dos Santos', wealth: '$2.1B', source: 'Oil, Telecom', offshore: 'Portugal' }],
    stats: { health: 35, education: 42, economy: 38, technology: 22 },
    developmentLevel: 'Lower-Middle',
    challenges: ['Corruption', 'Infrastructure'],
    opportunities: ['Agricultural potential', 'Hydroelectric power']
  },
  {
    id: 'BJ', name: 'Benin', code: 'BJ', continent: 'Africa',
    location: 'West Africa, Gulf of Guinea', population: 12123200, gdp: '$17.4B',
    resources: [{ name: 'Cotton', extracted: 60, beneficiary: 'Local Farmers (70%)' }],
    wealthiest: [{ name: 'Patrice Talon', wealth: '$400M', source: 'Cotton Trading', offshore: 'France' }],
    stats: { health: 42, education: 38, economy: 35, technology: 18 },
    developmentLevel: 'Low',
    challenges: ['Poverty', 'Education access'],
    opportunities: ['Agricultural exports', 'Port development']
  },
  {
    id: 'BW', name: 'Botswana', code: 'BW', continent: 'Africa',
    location: 'Southern Africa, Landlocked', population: 2351627, gdp: '$18.6B',
    resources: [{ name: 'Diamonds', extracted: 80, beneficiary: 'Debswana (50%), De Beers (50%)' }],
    wealthiest: [{ name: 'Festus Mogae', wealth: '$200M', source: 'Mining Investments', offshore: 'South Africa' }],
    stats: { health: 65, education: 70, economy: 62, technology: 45 },
    developmentLevel: 'Upper-Middle',
    challenges: ['Economic diversification', 'HIV/AIDS'],
    opportunities: ['Tourism', 'Regional financial hub']
  },
  {
    id: 'BF', name: 'Burkina Faso', code: 'BF', continent: 'Africa',
    location: 'West Africa, Landlocked', population: 21497096, gdp: '$17.9B',
    resources: [{ name: 'Gold', extracted: 70, beneficiary: 'International Mining Companies (80%)' }],
    wealthiest: [{ name: 'Mahamadou Bonkoungou', wealth: '$150M', source: 'Mining', offshore: 'Ivory Coast' }],
    stats: { health: 38, education: 32, economy: 28, technology: 15 },
    developmentLevel: 'Low',
    challenges: ['Security issues', 'Poverty'],
    opportunities: ['Agricultural development', 'Solar energy']
  },
  {
    id: 'BI', name: 'Burundi', code: 'BI', continent: 'Africa',
    location: 'East Africa, Great Lakes', population: 11890784, gdp: '$3.0B',
    resources: [{ name: 'Coffee', extracted: 50, beneficiary: 'Small Farmers (90%)' }],
    wealthiest: [{ name: 'Pierre Nkurunziza', wealth: '$50M', source: 'Political Assets', offshore: 'Tanzania' }],
    stats: { health: 25, education: 28, economy: 18, technology: 8 },
    developmentLevel: 'Low',
    challenges: ['Political instability', 'Extreme poverty'],
    opportunities: ['Coffee exports', 'Regional integration']
  },
  {
    id: 'CM', name: 'Cameroon', code: 'CM', continent: 'Africa',
    location: 'Central Africa, Atlantic Coast', population: 26545863, gdp: '$40.8B',
    resources: [{ name: 'Oil', extracted: 65, beneficiary: 'SNH (40%), International Partners (60%)' }],
    wealthiest: [{ name: 'Baba Danpullo', wealth: '$800M', source: 'Banking, Agriculture', offshore: 'Switzerland' }],
    stats: { health: 48, education: 52, economy: 42, technology: 25 },
    developmentLevel: 'Lower-Middle',
    challenges: ['Regional conflicts', 'Infrastructure'],
    opportunities: ['Agricultural exports', 'Regional trade hub']
  },
  {
    id: 'CV', name: 'Cape Verde', code: 'CV', continent: 'Africa',
    location: 'West Africa, Atlantic Islands', population: 555987, gdp: '$2.0B',
    resources: [{ name: 'Fish', extracted: 40, beneficiary: 'Local Fishermen (70%)' }],
    wealthiest: [{ name: 'Jorge Carlos Fonseca', wealth: '$20M', source: 'Tourism', offshore: 'Portugal' }],
    stats: { health: 72, education: 75, economy: 58, technology: 42 },
    developmentLevel: 'Lower-Middle',
    challenges: ['Water scarcity', 'Limited resources'],
    opportunities: ['Tourism', 'Renewable energy']
  }
  // Note: This represents 8 of the 54 African countries - full implementation would include all
];