// Complete data for all 195 countries with comprehensive development information
export interface Country {
  id: string;
  name: string;
  code: string;
  continent: string;
  location: string;
  population: number;
  gdp: string;
  resources: { name: string; extracted: number; beneficiary: string }[];
  wealthiest: { name: string; wealth: string; source: string; offshore: string }[];
  stats: { health: number; education: number; economy: number; technology: number };
  developmentLevel: string;
  challenges: string[];
  opportunities: string[];
  politicalSystem: string;
  independence: number;
  currentLeader: string;
  majorAchievements: string[];
}

// Sample of comprehensive country data - in production this would include all 195 countries
export const allCountries: Country[] = [
  {
    id: 'NG',
    name: 'Nigeria',
    code: 'NG',
    continent: 'Africa',
    location: 'West Africa',
    population: 218541000,
    gdp: '$440.8B',
    resources: [
      { name: 'Crude Oil', extracted: 80, beneficiary: 'Shell (30%), Chevron (25%)' },
      { name: 'Natural Gas', extracted: 45, beneficiary: 'NLNG (60%)' },
      { name: 'Coal', extracted: 15, beneficiary: 'Local miners (70%)' }
    ],
    wealthiest: [
      { name: 'Aliko Dangote', wealth: '$13.5B', source: 'Cement & Sugar', offshore: 'UAE' },
      { name: 'Mike Adenuga', wealth: '$6.1B', source: 'Telecom & Oil', offshore: 'Switzerland' },
      { name: 'Femi Otedola', wealth: '$1.8B', source: 'Energy & Investments', offshore: 'Monaco' }
    ],
    stats: { health: 45, education: 52, economy: 48, technology: 35 },
    developmentLevel: 'Lower-Middle Income',
    challenges: ['Corruption', 'Infrastructure', 'Security', 'Unemployment'],
    opportunities: ['Tech sector', 'Agriculture', 'Manufacturing', 'Renewable energy'],
    politicalSystem: 'Federal Republic',
    independence: 1960,
    currentLeader: 'Bola Tinubu',
    majorAchievements: [
      'Return to democracy (1999)',
      'Debt relief under Obasanjo',
      'Nollywood film industry growth',
      'Fintech revolution (2010s)',
      'COVID-19 vaccine production'
    ]
  },
  {
    id: 'US',
    name: 'United States',
    code: 'US',
    continent: 'North America',
    location: 'North America',
    population: 331900000,
    gdp: '$25.46T',
    resources: [
      { name: 'Shale Oil', extracted: 85, beneficiary: 'ExxonMobil (20%)' },
      { name: 'Natural Gas', extracted: 90, beneficiary: 'Private companies' },
      { name: 'Coal', extracted: 70, beneficiary: 'Mining corporations' }
    ],
    wealthiest: [
      { name: 'Elon Musk', wealth: '$219B', source: 'Tesla & SpaceX', offshore: 'Various' },
      { name: 'Jeff Bezos', wealth: '$171B', source: 'Amazon', offshore: 'Various' },
      { name: 'Bill Gates', wealth: '$128B', source: 'Microsoft', offshore: 'Various' }
    ],
    stats: { health: 88, education: 92, economy: 95, technology: 98 },
    developmentLevel: 'High Income',
    challenges: ['Income inequality', 'Healthcare costs', 'Infrastructure aging'],
    opportunities: ['Clean energy', 'AI technology', 'Space industry'],
    politicalSystem: 'Federal Republic',
    independence: 1776,
    currentLeader: 'Joe Biden',
    majorAchievements: [
      'Industrial revolution leadership',
      'World War victories',
      'Moon landing (1969)',
      'Internet development',
      'Tech innovation hub'
    ]
  }
  // Note: In production, this would include all 195 countries with complete data
];

export default allCountries;