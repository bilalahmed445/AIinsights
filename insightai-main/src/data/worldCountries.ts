import { Country } from './countries';
import { completeAfricaCountries } from './completeAfricaCountries';
import { allAsiaCountries } from './allAsiaCountries';
import { allEuropeCountries } from './allEuropeCountries';
import { allAmericasCountries } from './allAmericasCountries';
import { allOceaniaCountries } from './allOceaniaCountries';

// Complete dataset of all 195 countries organized by continent
export const worldCountries: Country[] = [
  ...completeAfricaCountries,
  ...allAsiaCountries,
  ...allEuropeCountries,
  ...allAmericasCountries,
  ...allOceaniaCountries
];

// Countries grouped by continent for easy access
export const countriesByContinent = {
  Africa: completeAfricaCountries,
  Asia: allAsiaCountries,
  Europe: allEuropeCountries,
  'North America': allAmericasCountries.filter(c => c.continent === 'North America'),
  'South America': allAmericasCountries.filter(c => c.continent === 'South America'),
  Oceania: allOceaniaCountries
};

// Statistics about the dataset
export const datasetStats = {
  totalCountries: worldCountries.length,
  continents: Object.keys(countriesByContinent).length,
  developmentLevels: {
    'High': worldCountries.filter(c => c.developmentLevel === 'High').length,
    'Upper-Middle': worldCountries.filter(c => c.developmentLevel === 'Upper-Middle').length,
    'Lower-Middle': worldCountries.filter(c => c.developmentLevel === 'Lower-Middle').length,
    'Low': worldCountries.filter(c => c.developmentLevel === 'Low').length
  }
};