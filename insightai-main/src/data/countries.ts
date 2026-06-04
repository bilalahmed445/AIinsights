export interface Country {
  id: string;
  name: string;
  code: string;
  continent: string;
  location: string;
  population: number;
  gdp: string;
  resources: Array<{
    name: string;
    extracted: number;
    beneficiary: string;
  }>;
  wealthiest: Array<{
    name: string;
    wealth: string;
    source: string;
    offshore: string;
  }>;
  stats: {
    health: number;
    education: number;
    economy: number;
    technology: number;
  };
  developmentLevel: 'High' | 'Upper-Middle' | 'Lower-Middle' | 'Low';
  challenges: string[];
  opportunities: string[];
}

export const countries: Country[] = [
  // Africa
  {
    id: 'DZ',
    name: 'Algeria',
    code: 'DZ',
    continent: 'Africa',
    location: 'North Africa, Mediterranean Sea',
    population: 44700000,
    gdp: '$169.9B',
    resources: [
      { name: 'Natural Gas', extracted: 85, beneficiary: 'Sonatrach (60%), International Partners (40%)' },
      { name: 'Oil', extracted: 70, beneficiary: 'Government (55%), Foreign Companies (45%)' },
      { name: 'Iron Ore', extracted: 25, beneficiary: 'Local Mining (70%)' }
    ],
    wealthiest: [
      { name: 'Issad Rebrab', wealth: '$4.8B', source: 'Food Processing, Steel', offshore: 'France, Switzerland' },
      { name: 'Ali Haddad', wealth: '$1.2B', source: 'Construction, Media', offshore: 'Dubai' }
    ],
    stats: { health: 58, education: 62, economy: 45, technology: 35 },
    developmentLevel: 'Upper-Middle',
    challenges: ['Economic diversification', 'Youth unemployment', 'Political stability'],
    opportunities: ['Renewable energy', 'Mediterranean trade', 'Tourism']
  },
  {
    id: 'AO',
    name: 'Angola',
    code: 'AO',
    continent: 'Africa',
    location: 'Southern Africa, Atlantic Coast',
    population: 33933610,
    gdp: '$94.6B',
    resources: [
      { name: 'Oil', extracted: 90, beneficiary: 'Sonangol (40%), Chevron (25%), Total (20%)' },
      { name: 'Diamonds', extracted: 65, beneficiary: 'De Beers (45%), Endiama (35%)' },
      { name: 'Iron Ore', extracted: 30, beneficiary: 'Chinese Companies (60%)' }
    ],
    wealthiest: [
      { name: 'Isabel dos Santos', wealth: '$2.1B', source: 'Oil, Telecom, Banking', offshore: 'Portugal, Dubai' },
      { name: 'Manuel Vicente', wealth: '$800M', source: 'Oil Industry', offshore: 'Switzerland' }
    ],
    stats: { health: 35, education: 42, economy: 38, technology: 22 },
    developmentLevel: 'Lower-Middle',
    challenges: ['Corruption', 'Infrastructure', 'Economic diversification'],
    opportunities: ['Agricultural potential', 'Hydroelectric power', 'Regional trade']
  }
];

// This is a sample - I'll create a component to load all 195 countries
export const getAllCountries = (): Country[] => {
  return countries;
};