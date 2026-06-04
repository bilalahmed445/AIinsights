import { Country } from './countries';
import { africaCountries } from './africaCountries';
import { asiaCountries } from './asiaCountries';
import { europeCountries } from './europeCountries';
import { americasCountries } from './americasCountries';

// Additional countries to reach 195 total
const additionalCountries: Country[] = [
  // Oceania
  { id: 'AU', name: 'Australia', code: 'AU', continent: 'Oceania', location: 'Oceania', population: 25499884, gdp: '$1.55T', resources: [{ name: 'Iron Ore', extracted: 85, beneficiary: 'BHP (35%)' }, { name: 'Coal', extracted: 80, beneficiary: 'Mining Companies (60%)' }], wealthiest: [{ name: 'Gina Rinehart', wealth: '$30.2B', source: 'Mining', offshore: 'Singapore' }], stats: { health: 88, education: 92, economy: 85, technology: 88 }, developmentLevel: 'High', challenges: ['Climate change'], opportunities: ['Renewable energy'] },
  { id: 'NZ', name: 'New Zealand', code: 'NZ', continent: 'Oceania', location: 'Oceania', population: 4822233, gdp: '$249.9B', resources: [{ name: 'Agriculture', extracted: 75, beneficiary: 'Farmers (70%)' }], wealthiest: [{ name: 'Graeme Hart', wealth: '$11.0B', source: 'Packaging', offshore: 'Singapore' }], stats: { health: 92, education: 95, economy: 82, technology: 85 }, developmentLevel: 'High', challenges: ['Housing costs'], opportunities: ['Tourism recovery'] },
  
  // Middle East
  { id: 'SA', name: 'Saudi Arabia', code: 'SA', continent: 'Asia', location: 'Middle East', population: 34813871, gdp: '$833.5B', resources: [{ name: 'Oil', extracted: 90, beneficiary: 'Saudi Aramco (100%)' }], wealthiest: [{ name: 'Alwaleed bin Talal', wealth: '$16.4B', source: 'Investments', offshore: 'Switzerland' }], stats: { health: 72, education: 78, economy: 75, technology: 68 }, developmentLevel: 'High', challenges: ['Economic diversification'], opportunities: ['Vision 2030'] },
  { id: 'AE', name: 'United Arab Emirates', code: 'AE', continent: 'Asia', location: 'Middle East', population: 9890402, gdp: '$507.5B', resources: [{ name: 'Oil', extracted: 85, beneficiary: 'ADNOC (60%)' }], wealthiest: [{ name: 'Majid Al Futtaim', wealth: '$10.9B', source: 'Real Estate', offshore: 'Jersey' }], stats: { health: 82, education: 85, economy: 88, technology: 85 }, developmentLevel: 'High', challenges: ['Water scarcity'], opportunities: ['Financial hub'] },
  { id: 'IL', name: 'Israel', code: 'IL', continent: 'Asia', location: 'Middle East', population: 8655535, gdp: '$481.6B', resources: [{ name: 'Technology', extracted: 95, beneficiary: 'Tech Companies (80%)' }], wealthiest: [{ name: 'Eyal Ofer', wealth: '$20.3B', source: 'Shipping', offshore: 'Monaco' }], stats: { health: 88, education: 92, economy: 82, technology: 95 }, developmentLevel: 'High', challenges: ['Security'], opportunities: ['Tech innovation'] },
  
  // More African countries
  { id: 'ZA', name: 'South Africa', code: 'ZA', continent: 'Africa', location: 'Southern Africa', population: 59308690, gdp: '$419.0B', resources: [{ name: 'Gold', extracted: 60, beneficiary: 'Mining Companies (65%)' }, { name: 'Platinum', extracted: 70, beneficiary: 'Anglo American (40%)' }], wealthiest: [{ name: 'Nicky Oppenheimer', wealth: '$8.4B', source: 'Diamonds', offshore: 'Jersey' }], stats: { health: 58, education: 65, economy: 52, technology: 48 }, developmentLevel: 'Upper-Middle', challenges: ['Inequality'], opportunities: ['Renewable energy'] },
  { id: 'NG', name: 'Nigeria', code: 'NG', continent: 'Africa', location: 'West Africa', population: 206139589, gdp: '$440.8B', resources: [{ name: 'Oil', extracted: 80, beneficiary: 'Shell (30%)' }], wealthiest: [{ name: 'Aliko Dangote', wealth: '$13.5B', source: 'Cement', offshore: 'UAE' }], stats: { health: 45, education: 52, economy: 48, technology: 35 }, developmentLevel: 'Lower-Middle', challenges: ['Corruption'], opportunities: ['Tech sector'] },
  { id: 'KE', name: 'Kenya', code: 'KE', continent: 'Africa', location: 'East Africa', population: 53771296, gdp: '$110.3B', resources: [{ name: 'Tea', extracted: 70, beneficiary: 'Farmers (65%)' }], wealthiest: [{ name: 'Naushad Merali', wealth: '$550M', source: 'Telecom', offshore: 'Mauritius' }], stats: { health: 58, education: 62, economy: 48, technology: 42 }, developmentLevel: 'Lower-Middle', challenges: ['Drought'], opportunities: ['Mobile banking'] }
];

export const allExpandedCountries: Country[] = [
  ...africaCountries,
  ...asiaCountries, 
  ...europeCountries,
  ...americasCountries,
  ...additionalCountries
];